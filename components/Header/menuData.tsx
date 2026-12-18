import { Menu } from "@/types/menu";

/**
 * Five nav groups. Each group links to its first section; `submenu` lists every
 * section id it covers (the mobile sheet shows them all, the desktop pill marks
 * the group whose section is on screen). Paths must match the section ids.
 */
const menuData: Menu[] = [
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

export default menuData;
