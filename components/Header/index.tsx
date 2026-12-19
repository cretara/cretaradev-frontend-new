"use client";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import ThemeToggler from "./ThemeToggler";
import menuData from "./menuData";
import { toTestId } from "@/lib/testId";

const noopSubscribe = () => () => {};

/** section id -> id of the nav group that covers it */
const groupOfSection = new Map(
  menuData.flatMap((group) =>
    (group.submenu ?? []).map((item) => [item.path?.split("#")[1] ?? "", group.id] as const),
  ),
);

const subscribeToScroll = (onChange: () => void) => {
  globalThis.window.addEventListener("scroll", onChange, { passive: true });
  return () => globalThis.window.removeEventListener("scroll", onChange);
};

const Header = ({ glyph }: { glyph: ReactNode }) => {
  const [navbarOpen, setNavbarOpen] = useState(false);
  // true only after hydration; false on server and first client render
  const mounted = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );

  const toggleRef = useRef<HTMLButtonElement>(null);

  // Escape closes the open mobile menu and returns focus to its toggle
  useEffect(() => {
    if (!navbarOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setNavbarOpen(false);
      toggleRef.current?.focus();
    };
    globalThis.window.addEventListener("keydown", onKeyDown);
    return () => globalThis.window.removeEventListener("keydown", onKeyDown);
  }, [navbarOpen]);

  // While the mobile menu is open, the page behind it neither scrolls nor takes focus
  useEffect(() => {
    if (!navbarOpen) return;
    const behind = document.querySelectorAll("main, footer");
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    behind.forEach((element) => element.setAttribute("inert", ""));
    return () => {
      root.style.overflow = previousOverflow;
      behind.forEach((element) => element.removeAttribute("inert"));
    };
  }, [navbarOpen]);

  // The pill lifts off the page once it has scrolled 80px; the `mounted &&`
  // gate keeps the first client render identical to the server's.
  const scrolled = useSyncExternalStore(
    subscribeToScroll,
    () => globalThis.window.scrollY >= 80,
    () => false,
  );

  // The group whose section crosses the middle of the viewport carries the marker
  const [activeGroup, setActiveGroup] = useState(menuData[0].id);

  useEffect(() => {
    const sections = [...groupOfSection.keys()]
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);
    if (sections.length === 0) return;
    // Callbacks only carry the entries that changed, so keep the state of all
    // sections and pick the topmost one inside the band
    const inBand = new Map<string, boolean>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => inBand.set(entry.target.id, entry.isIntersecting));
        const current = sections.find((section) => inBand.get(section.id));
        if (current) {
          setActiveGroup(groupOfSection.get(current.id) ?? menuData[0].id);
        } else if (sections[0].getBoundingClientRect().top > globalThis.window.innerHeight / 2) {
          // above the first section (the hero)
          setActiveGroup(menuData[0].id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 flex justify-center px-4 pt-4">
      <div
        className={`relative z-10 flex w-full items-center gap-1.5 rounded-full border border-line bg-nav py-1.5 pr-1.5 pl-4 backdrop-blur-xl transition-shadow duration-300 lg:w-auto ${
          mounted && scrolled ? "shadow-float" : ""
        }`}
      >
        <Link
          href="/#home"
          data-testid="nav-link-home"
          className="mr-auto flex min-h-11 items-center gap-2.5 pr-2.5 font-mono text-sm font-medium lg:mr-0"
        >
          {glyph}
          cretara.dev
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex gap-0.5">
            {menuData.map((group) => {
              const active = group.id === activeGroup;
              return (
                <li key={group.id}>
                  <Link
                    href={group.path ?? "/"}
                    data-testid={`nav-link-${toTestId(group.title)}`}
                    aria-current={active ? "true" : undefined}
                    className={`relative flex min-h-11 items-center px-3.5 text-sm ${
                      active ? "font-medium text-ink" : "text-muted hover:text-ink"
                    }`}
                  >
                    {group.title}
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-3.5 bottom-2 h-0.5 rounded-full bg-linear-to-r from-trace to-signal"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <ThemeToggler />

        <Link
          href="/#contact"
          className="hidden min-h-11 items-center rounded-full bg-ink px-4.5 text-sm font-semibold text-on-ink sm:inline-flex"
        >
          Get in touch
        </Link>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setNavbarOpen(!navbarOpen)}
          id="navbarToggler"
          data-testid="navbar-toggle"
          aria-label="Menu"
          aria-expanded={navbarOpen}
          aria-controls="navbarCollapse"
          className="flex size-11 cursor-pointer items-center justify-center rounded-full bg-ink text-on-ink lg:hidden"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {navbarOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
          </svg>
        </button>
      </div>

      <nav
        id="navbarCollapse"
        data-testid="navbar-menu"
        aria-label="Sections"
        className={`fixed inset-0 overflow-y-auto bg-ground px-5 pt-28 pb-10 lg:hidden ${
          navbarOpen ? "block" : "hidden"
        }`}
      >
        <ul className="ml-1 flex flex-col gap-6 border-l border-line pl-6">
          {menuData.map((group) => {
            const active = group.id === activeGroup;
            return (
              <li key={group.id} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute top-1 -left-7.5 size-2.5 rounded-full border-[1.5px] ${
                    active ? "node-live" : "border-trace bg-ground"
                  }`}
                />
                <p className={`label-mono ${active ? "text-signal" : "text-faint"}`}>{group.title}</p>
                <ul className="mt-1">
                  {group.submenu?.map((item) => (
                    <li key={item.id}>
                      <Link
                        href={item.path ?? "/"}
                        data-testid={`mobile-nav-link-${toTestId(item.title)}`}
                        onClick={() => setNavbarOpen(false)}
                        className="flex min-h-12 items-center text-2xl font-semibold tracking-tight"
                      >
                        {item.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
};

export default Header;
