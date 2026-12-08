// Visual diff between two running builds of the site (e.g. master vs. the current branch).
//
// Usage (both servers must already be running):
//   BASE_A=http://127.0.0.1:3001 BASE_B=http://127.0.0.1:3000 node scripts/visual-diff.mjs
//
// Writes screenshots, pixel-diff images, an index.html side-by-side report and
// summary.json into OUT (default: ./visual-diff). The script never fails on
// differences: it reports them, so it can be run before and after a change.

import { chromium } from "@playwright/test";
import fs from "node:fs/promises";
import path from "node:path";

const BASE_A = process.env.BASE_A ?? "http://127.0.0.1:3001"; // reference, e.g. master
const BASE_B = process.env.BASE_B ?? "http://127.0.0.1:3000"; // candidate, e.g. this branch
const OUT = path.resolve(process.env.OUT ?? "visual-diff");

const ROUTES = ["/", "/about"];
const VIEWPORTS = {
  desktop: { width: 1440, height: 900 },
  mobile: { width: 390, height: 844 },
};
// Per-pixel colour distance (sum of channel deltas) above which a pixel counts as changed.
const PIXEL_THRESHOLD = 30;

const FREEZE_CSS = `
  *, *::before, *::after {
    animation-duration: 0s !important;
    animation-delay: 0s !important;
    transition: none !important;
    caret-color: transparent !important;
  }
`;

const slugFor = (route) => (route === "/" ? "home" : route.replace(/^\//, "").replaceAll("/", "-"));

async function capture(browser, base, route, viewport) {
  const context = await browser.newContext({
    viewport,
    deviceScaleFactor: 1,
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  try {
    await page.goto(base + route, { waitUntil: "networkidle" });
    await page.addStyleTag({ content: FREEZE_CSS });
    // Scroll through the page so scroll-triggered animations (wow.js, Skills) reach their final state.
    const height = await page.evaluate(() => document.body.scrollHeight);
    await page.evaluate(
      (pageHeight) =>
        new Promise((resolve) => {
          let y = 0;
          const scrollNext = () => {
            if (y >= pageHeight) {
              window.scrollTo(0, 0);
              resolve();
              return;
            }
            window.scrollTo(0, y);
            y += 400;
            setTimeout(scrollNext, 60);
          };
          scrollNext();
        }),
      height,
    );
    await page.waitForTimeout(1200);
    return await page.screenshot({ fullPage: true, animations: "disabled" });
  } finally {
    await context.close();
  }
}

// Runs in the browser: compares two PNGs pixel by pixel on canvas.
async function diffInBrowser(page, pngA, pngB) {
  return page.evaluate(
    async ([a, b, threshold]) => {
      const load = (src) =>
        new Promise((resolve, reject) => {
          const img = new Image();
          img.onload = () => resolve(img);
          img.onerror = reject;
          img.src = src;
        });
      const [imgA, imgB] = await Promise.all([load(a), load(b)]);
      const width = Math.max(imgA.width, imgB.width);
      const height = Math.max(imgA.height, imgB.height);

      const pixelsOf = (img) => {
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0);
        return ctx.getImageData(0, 0, width, height).data;
      };
      const dataA = pixelsOf(imgA);
      const dataB = pixelsOf(imgB);

      const out = document.createElement("canvas");
      out.width = width;
      out.height = height;
      const outCtx = out.getContext("2d");
      const outData = outCtx.createImageData(width, height);

      let changed = 0;
      const total = width * height;
      for (let i = 0; i < total; i++) {
        const p = i * 4;
        const x = i % width;
        const y = Math.floor(i / width);
        const outsideA = x >= imgA.width || y >= imgA.height;
        const outsideB = x >= imgB.width || y >= imgB.height;
        const delta =
          Math.abs(dataA[p] - dataB[p]) +
          Math.abs(dataA[p + 1] - dataB[p + 1]) +
          Math.abs(dataA[p + 2] - dataB[p + 2]);
        if (outsideA || outsideB || delta > threshold) {
          changed++;
          outData.data[p] = 255;
          outData.data[p + 1] = 0;
          outData.data[p + 2] = 0;
        } else {
          // Unchanged pixels are shown faded grey so the changes stand out.
          const lum = (dataB[p] + dataB[p + 1] + dataB[p + 2]) / 3;
          const faded = 255 - (255 - lum) * 0.25;
          outData.data[p] = faded;
          outData.data[p + 1] = faded;
          outData.data[p + 2] = faded;
        }
        outData.data[p + 3] = 255;
      }
      outCtx.putImageData(outData, 0, 0);

      return {
        changedPixels: changed,
        totalPixels: total,
        sizeA: [imgA.width, imgA.height],
        sizeB: [imgB.width, imgB.height],
        diffPng: out.toDataURL("image/png"),
      };
    },
    [pngA, pngB, PIXEL_THRESHOLD],
  );
}

const toDataUrl = (buffer) => `data:image/png;base64,${buffer.toString("base64")}`;

function renderReport(results) {
  const rows = results
    .map(
      (r) => `
    <section>
      <h2>${r.route} &middot; ${r.viewportName} <small>${r.changedPercent.toFixed(3)}% pixels changed
        (${r.changedPixels} of ${r.totalPixels}) &middot; master ${r.sizeA.join("x")} / branch ${r.sizeB.join("x")}</small></h2>
      <div class="row">
        <figure><figcaption>master</figcaption><img src="${r.dir}/master.png" alt="master ${r.route} ${r.viewportName}"></figure>
        <figure><figcaption>branch</figcaption><img src="${r.dir}/branch.png" alt="branch ${r.route} ${r.viewportName}"></figure>
        <figure><figcaption>diff (red = changed)</figcaption><img src="${r.dir}/diff.png" alt="diff ${r.route} ${r.viewportName}"></figure>
      </div>
    </section>`,
    )
    .join("\n");
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>Visual diff: master vs branch</title>
<style>
  body { font-family: system-ui, sans-serif; margin: 24px; background: #f4f4f5; color: #111; }
  section { margin-bottom: 48px; }
  h2 small { font-weight: normal; color: #555; font-size: 0.8em; }
  .row { display: flex; gap: 16px; align-items: flex-start; overflow-x: auto; }
  figure { margin: 0; }
  figcaption { font-size: 13px; margin-bottom: 4px; }
  img { border: 1px solid #ccc; max-width: none; background: #fff; }
</style></head>
<body>
<h1>Visual diff: master vs branch</h1>
<p>Generated ${new Date().toISOString()}. master = ${BASE_A}, branch = ${BASE_B}.</p>
${rows}
</body></html>`;
}

// Captures both builds for one route/viewport, writes the images and returns the result row.
async function runCase(browser, checker, route, viewportName, viewport) {
  const dirName = `${slugFor(route)}-${viewportName}`;
  const dir = path.join(OUT, dirName);
  await fs.mkdir(dir, { recursive: true });

  const pngA = await capture(browser, BASE_A, route, viewport);
  const pngB = await capture(browser, BASE_B, route, viewport);
  const diff = await diffInBrowser(checker, toDataUrl(pngA), toDataUrl(pngB));

  await fs.writeFile(path.join(dir, "master.png"), pngA);
  await fs.writeFile(path.join(dir, "branch.png"), pngB);
  await fs.writeFile(path.join(dir, "diff.png"), Buffer.from(diff.diffPng.split(",")[1], "base64"));

  const result = {
    route,
    viewportName,
    dir: dirName,
    changedPixels: diff.changedPixels,
    totalPixels: diff.totalPixels,
    changedPercent: (diff.changedPixels / diff.totalPixels) * 100,
    sizeA: diff.sizeA,
    sizeB: diff.sizeB,
  };
  console.log(
    `${route.padEnd(8)} ${viewportName.padEnd(8)} ${result.changedPercent.toFixed(3)}% changed` +
      ` (${diff.sizeA.join("x")} vs ${diff.sizeB.join("x")})`,
  );
  return result;
}

// Runs the async task for each item one after another, keeping the input order.
function runSequentially(items, task) {
  return items.reduce(
    async (previous, item) => [...(await previous), await task(item)],
    Promise.resolve([]),
  );
}

async function main() {
  await fs.mkdir(OUT, { recursive: true });
  const browser = await chromium.launch();
  const checker = await browser.newPage();
  const cases = ROUTES.flatMap((route) =>
    Object.entries(VIEWPORTS).map(([viewportName, viewport]) => ({ route, viewportName, viewport })),
  );

  let results;
  try {
    results = await runSequentially(cases, ({ route, viewportName, viewport }) =>
      runCase(browser, checker, route, viewportName, viewport),
    );
  } finally {
    await browser.close();
  }

  await fs.writeFile(path.join(OUT, "summary.json"), JSON.stringify(results, null, 2));
  await fs.writeFile(path.join(OUT, "index.html"), renderReport(results));
  console.log(`Report: ${path.join(OUT, "index.html")}`);
}

try {
  await main();
} catch (error) {
  console.error(error);
  process.exitCode = 1;
}
