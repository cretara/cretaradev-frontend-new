#!/usr/bin/env node
// Verifies that a React component file (components/**/*.tsx) holds only imports,
// one component, its *Props type and the default export. See
// .claude/rules/component-file-structure.md.
// Also verifies that no other source file in components/, lib/ or app/ declares a
// type, interface or enum. See .claude/rules/types-in-model-files.md.
//
// Usage: as a Claude Code PostToolUse hook (reads the hook JSON on stdin), or
//        node check-component-structure.mjs <file...>
// Exit 2 with the violations on stderr when a file breaks the rule, 0 otherwise.

import { readFileSync } from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const projectDir = process.env.CLAUDE_PROJECT_DIR ?? process.cwd();
/** @type {typeof import("typescript")} */
const ts = createRequire(path.join(projectDir, "package.json"))("typescript");

const topFolder = (file) => path.relative(projectDir, path.resolve(projectDir, file)).split(path.sep)[0];

const isComponentFile = (file) => topFolder(file) === "components" && file.endsWith(".tsx");

/** Source files that are not components but must not declare types either */
const isOtherSourceFile = (file) =>
  !isComponentFile(file) && ["components", "lib", "app"].includes(topFolder(file)) && /\.tsx?$/.test(file);

const startsUppercase = (name) => /^[A-Z]/.test(name ?? "");

const isFunctionLike = (node) =>
  node && (ts.isArrowFunction(node) || ts.isFunctionExpression(node));

/** Unwraps `memo(...)`, `forwardRef(...)` and `as` casts around a component initializer */
const unwrap = (node) => {
  let current = node;
  while (current) {
    if (ts.isCallExpression(current)) {
      const { arguments: callArgs } = current; // the call's argument nodes, not a function's `arguments`
      if (callArgs.length === 0) break;
      [current] = callArgs;
    } else if (ts.isAsExpression(current) || ts.isParenthesizedExpression(current)) {
      current = current.expression;
    } else {
      break;
    }
  }
  return current;
};

const check = (file) => {
  const source = readFileSync(path.resolve(projectDir, file), { encoding: "utf8" });
  const sf = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const problems = [];
  const components = [];
  const report = (node, message) => {
    const { line } = sf.getLineAndCharacterOfPosition(node.getStart(sf));
    problems.push(`${file}:${line + 1}  ${message}`);
  };

  for (const statement of sf.statements) {
    if (ts.isImportDeclaration(statement) || ts.isExportAssignment(statement)) continue;
    if (ts.isExpressionStatement(statement) && ts.isStringLiteral(statement.expression)) continue; // "use client"
    if (ts.isExportDeclaration(statement)) {
      report(statement, "re-exports do not belong in a component file");
    } else if (ts.isInterfaceDeclaration(statement)) {
      report(statement, `interface ${statement.name.text}: move it to types/<name>.model.ts`);
    } else if (ts.isEnumDeclaration(statement)) {
      report(statement, `enum ${statement.name.text}: move it to types/<name>.model.ts`);
    } else if (ts.isClassDeclaration(statement)) {
      report(statement, `class ${statement.name?.text ?? "(anonymous)"}: move it to {Component}.utils.ts`);
    } else if (ts.isTypeAliasDeclaration(statement)) {
      if (!statement.name.text.endsWith("Props")) {
        report(statement, `type ${statement.name.text}: move it to types/<name>.model.ts (only <Name>Props may stay)`);
      }
    } else if (ts.isFunctionDeclaration(statement)) {
      const name = statement.name?.text;
      if (startsUppercase(name) || (!name && statement.modifiers?.some((m) => m.kind === ts.SyntaxKind.DefaultKeyword))) {
        components.push(statement);
      } else {
        report(statement, `function ${name ?? "(anonymous)"}: move it to {Component}.utils.ts`);
      }
    } else if (ts.isVariableStatement(statement)) {
      /** @type {import("typescript").NodeArray<import("typescript").VariableDeclaration>} */
      const declarations = statement.declarationList.declarations;
      for (const declaration of declarations) {
        const name = ts.isIdentifier(declaration.name) ? declaration.name.text : undefined;
        if (startsUppercase(name) && isFunctionLike(unwrap(declaration.initializer))) {
          components.push(declaration);
        } else {
          report(declaration, `const ${name ?? "(destructured)"}: move it to {Component}.constants.ts or {Component}.utils.ts`);
        }
      }
    } else {
      report(statement, "statement outside the component: move it to {Component}.utils.ts");
    }
  }

  if (components.length > 1) {
    components.slice(1).forEach((node) => report(node, "second component in the file: give it its own .tsx file"));
  }
  return problems;
};

/** Types, interfaces and enums declared in a non-component file; a .tsx route may keep its <Name>Props */
const checkTypes = (file) => {
  const source = readFileSync(path.resolve(projectDir, file), { encoding: "utf8" });
  const sf = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true);
  return sf.statements
    .filter(
      (statement) =>
        ts.isInterfaceDeclaration(statement) ||
        ts.isEnumDeclaration(statement) ||
        (ts.isTypeAliasDeclaration(statement) && !(file.endsWith(".tsx") && statement.name.text.endsWith("Props"))),
    )
    .map((statement) => {
      const { line } = sf.getLineAndCharacterOfPosition(statement.getStart(sf));
      return `${file}:${line + 1}  ${statement.name.text}: move it to types/<name>.model.ts`;
    });
};

const readStdin = () => {
  try {
    return readFileSync(0, "utf8");
  } catch {
    return "";
  }
};

const argFiles = process.argv.slice(2);
let files = argFiles;
if (argFiles.length === 0) {
  const raw = readStdin().trim();
  if (!raw) process.exit(0);
  const input = JSON.parse(raw);
  const target = input.tool_input?.file_path;
  files = target ? [target] : [];
}

const problems = files.filter(isComponentFile).flatMap(check);
const typeProblems = files.filter(isOtherSourceFile).flatMap(checkTypes);
if (problems.length > 0) {
  console.error(
    [
      "Component file structure violations (.claude/rules/component-file-structure.md):",
      ...problems.map((problem) => `  - ${problem}`),
      "A component file holds only the component, its <Name>Props type and the default export.",
    ].join("\n"),
  );
}
if (typeProblems.length > 0) {
  console.error(
    [
      "Type placement violations (.claude/rules/types-in-model-files.md):",
      ...typeProblems.map((problem) => `  - ${problem}`),
    ].join("\n"),
  );
}
if (problems.length + typeProblems.length > 0) process.exit(2);
