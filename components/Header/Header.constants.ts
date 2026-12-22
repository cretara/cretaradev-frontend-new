import type { Menu } from "@/types/menu";

/**
 * Five nav groups. Each group links to its first section; `submenu` lists every
 * section id it covers (the mobile sheet shows them all, the desktop pill marks
 * the group whose section is on screen). Paths must match the section ids.
 */
export const menuData: Menu[] = [
  {
    id: 1,
    title: "Profile",
    path: "/#about",
    newTab: false,
    submenu: [
      { id: 11, title: "Home", path: "/#home", newTab: false },
      { id: 12, title: "About", path: "/#about", newTab: false },
    ],
  },
  {
    id: 2,
    title: "Work",
    path: "/#experience",
    newTab: false,
    submenu: [
      { id: 21, title: "Experience", path: "/#experience", newTab: false },
      { id: 22, title: "Projects", path: "/#projects", newTab: false },
    ],
  },
  {
    id: 3,
    title: "Expertise",
    path: "/#skills",
    newTab: false,
    submenu: [{ id: 31, title: "Skills", path: "/#skills", newTab: false }],
  },
  {
    id: 4,
    title: "Learning",
    path: "/#credentials",
    newTab: false,
    submenu: [
      { id: 41, title: "Credentials", path: "/#credentials", newTab: false },
      { id: 42, title: "Education", path: "/#education", newTab: false },
    ],
  },
  {
    id: 5,
    title: "Contact",
    path: "/#contact",
    newTab: false,
    submenu: [{ id: 51, title: "Contact", path: "/#contact", newTab: false }],
  },
];

/**
 * One logo per theme, each with its own intrinsic size. CSS picks the visible one,
 * so the server markup is right before the theme is known on the client.
 */
export const LOGOS = [
  { src: "/images/logo-light.png", width: 224, height: 47, className: "dark:hidden" },
  { src: "/images/logo-dark.png", width: 224, height: 56, className: "hidden dark:block" },
];

/** Scroll distance after which the header pill lifts off the page */
export const HEADER_LIFT_OFFSET_PX = 80;

/** A thin band across the middle of the viewport: the section inside it is the current one */
export const SCROLL_SPY_ROOT_MARGIN = "-45% 0px -50% 0px";

/** Tailwind's `lg` breakpoint, where the desktop nav replaces the mobile sheet */
export const DESKTOP_MEDIA_QUERY = "(min-width: 64rem)";

/** Everything behind the open menu sheet that could still take focus */
export const BEHIND_MENU_SELECTOR = 'main, footer, [data-testid="scroll-to-top"]';

export const SHEET_FIRST_LINK_SELECTOR = "#navbarCollapse a";
