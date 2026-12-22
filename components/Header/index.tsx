"use client";
import Link from "next/link";
import { useCallback, useRef, useState, type ReactNode } from "react";
import DesktopNav from "@/components/Header/DesktopNav";
import MenuToggle from "@/components/Header/MenuToggle";
import MobileMenu from "@/components/Header/MobileMenu";
import ThemeToggler from "@/components/Header/ThemeToggler";
import {
  useActiveGroup,
  useCloseOnDesktop,
  useEscapeKey,
  useFocusSheet,
  useLockPageBehind,
  useScrolled,
} from "@/components/Header/Header.utils";

type HeaderProps = { glyph: ReactNode };

const Header = ({ glyph }: HeaderProps) => {
  const [navbarOpen, setNavbarOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const activeGroup = useActiveGroup();
  const lifted = useScrolled();

  const close = useCallback(() => setNavbarOpen(false), []);
  // Escape and sheet links close the menu and return focus to its toggle
  const closeAndRefocus = useCallback(() => {
    setNavbarOpen(false);
    toggleRef.current?.focus();
  }, []);
  useEscapeKey(navbarOpen, closeAndRefocus);
  useCloseOnDesktop(navbarOpen, close);
  useLockPageBehind(navbarOpen);
  useFocusSheet(navbarOpen);

  return (
    // While the sheet is open the header, toggle included, is a modal dialog
    <header
      role={navbarOpen ? "dialog" : undefined}
      aria-modal={navbarOpen || undefined}
      aria-label={navbarOpen ? "Menu" : undefined}
      className="sticky top-0 z-50 flex justify-center px-4 pt-4"
    >
      <div
        className={`relative z-10 flex w-full items-center gap-1.5 rounded-full border border-line bg-nav py-1.5 pr-1.5 pl-4 backdrop-blur-xl transition-shadow duration-300 lg:w-auto ${
          lifted ? "shadow-float" : ""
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

        <DesktopNav activeGroup={activeGroup} />
        <ThemeToggler />

        <Link
          href="/#contact"
          className="hidden min-h-11 items-center rounded-full bg-ink px-4.5 text-sm font-semibold text-on-ink sm:inline-flex"
        >
          Get in touch
        </Link>

        <MenuToggle buttonRef={toggleRef} open={navbarOpen} onToggle={() => setNavbarOpen(!navbarOpen)} />
      </div>

      <MobileMenu open={navbarOpen} activeGroup={activeGroup} onNavigate={closeAndRefocus} />
    </header>
  );
};

export default Header;
