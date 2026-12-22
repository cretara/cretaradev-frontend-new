import { useEffect, useState, useSyncExternalStore } from "react";
import {
  BEHIND_MENU_SELECTOR,
  DESKTOP_MEDIA_QUERY,
  HEADER_LIFT_OFFSET_PX,
  menuData,
  SCROLL_SPY_ROOT_MARGIN,
  SHEET_FIRST_LINK_SELECTOR,
} from "@/components/Header/Header.constants";

/** section id -> id of the nav group that covers it */
export const groupOfSection = new Map(
  menuData.flatMap((group) =>
    (group.submenu ?? []).map((item) => [item.path?.split("#")[1] ?? "", group.id] as const),
  ),
);

const defaultGroupId = menuData[0].id;

const subscribeToScroll = (onChange: () => void) => {
  globalThis.window.addEventListener("scroll", onChange, { passive: true });
  return () => globalThis.window.removeEventListener("scroll", onChange);
};

/** True once the page has scrolled past the lift offset; false on the server */
export const useScrolled = () =>
  useSyncExternalStore(
    subscribeToScroll,
    () => globalThis.window.scrollY >= HEADER_LIFT_OFFSET_PX,
    () => false,
  );

/** Calls `onEscape` when Escape is pressed while `active` */
export const useEscapeKey = (active: boolean, onEscape: () => void) => {
  useEffect(() => {
    if (!active) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onEscape();
    };
    globalThis.window.addEventListener("keydown", onKeyDown);
    return () => globalThis.window.removeEventListener("keydown", onKeyDown);
  }, [active, onEscape]);
};

/** While `active`, calls `onDesktop` when the viewport widens to the desktop layout */
export const useCloseOnDesktop = (active: boolean, onDesktop: () => void) => {
  useEffect(() => {
    if (!active) return;
    const query = globalThis.window.matchMedia(DESKTOP_MEDIA_QUERY);
    const onChange = () => {
      if (query.matches) onDesktop();
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, [active, onDesktop]);
};

/** While `locked`, the page behind the menu neither scrolls nor takes focus */
export const useLockPageBehind = (locked: boolean) => {
  useEffect(() => {
    if (!locked) return;
    // Only what this locks is unlocked, so elements that were inert already stay so
    const behind = new Set<Element>();
    const lock = () => {
      for (const element of document.querySelectorAll(BEHIND_MENU_SELECTOR)) {
        if (element.hasAttribute("inert")) continue;
        element.setAttribute("inert", "");
        behind.add(element);
      }
    };
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    lock();
    // Content can mount while the menu is open, e.g. on back/forward navigation
    const observer = new MutationObserver(lock);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      root.style.overflow = previousOverflow;
      behind.forEach((element) => element.removeAttribute("inert"));
    };
  }, [locked]);
};

/** Moves focus into the menu sheet when it opens */
export const useFocusSheet = (open: boolean) => {
  useEffect(() => {
    if (open) document.querySelector<HTMLElement>(SHEET_FIRST_LINK_SELECTOR)?.focus();
  }, [open]);
};

/** The id of the nav group whose section crosses the middle of the viewport */
export const useActiveGroup = () => {
  const [activeGroup, setActiveGroup] = useState(defaultGroupId);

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
        // With no section in the band (a gap between two) the previous group stays
        if (current) setActiveGroup(groupOfSection.get(current.id) ?? defaultGroupId);
      },
      { rootMargin: SCROLL_SPY_ROOT_MARGIN },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return activeGroup;
};
