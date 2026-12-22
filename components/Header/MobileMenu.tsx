import Link from "next/link";
import { menuData } from "@/components/Header/Header.constants";
import { toTestId } from "@/lib/testId";

type MobileMenuProps = {
  open: boolean;
  activeGroup: number;
  onNavigate: () => void;
};

/** The full-screen sheet listing every section, shown below the lg breakpoint */
const MobileMenu = ({ open, activeGroup, onNavigate }: MobileMenuProps) => (
  <nav
    id="navbarCollapse"
    data-testid="navbar-menu"
    aria-label="Sections"
    className={`fixed inset-0 overflow-y-auto bg-ground px-5 pt-28 pb-10 lg:hidden ${
      open ? "block" : "hidden"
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
                    onClick={onNavigate}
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
);

export default MobileMenu;
