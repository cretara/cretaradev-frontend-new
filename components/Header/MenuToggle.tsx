import type { Ref } from "react";

type MenuToggleProps = {
  open: boolean;
  onToggle: () => void;
  buttonRef: Ref<HTMLButtonElement>;
};

/** The burger button that opens and closes the mobile menu */
const MenuToggle = ({ open, onToggle, buttonRef }: MenuToggleProps) => (
  <button
    ref={buttonRef}
    type="button"
    onClick={onToggle}
    id="navbarToggler"
    data-testid="navbar-toggle"
    aria-label="Menu"
    aria-expanded={open}
    aria-controls="navbarCollapse"
    className="flex size-11 cursor-pointer items-center justify-center rounded-full bg-ink text-on-ink lg:hidden"
  >
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
    </svg>
  </button>
);

export default MenuToggle;
