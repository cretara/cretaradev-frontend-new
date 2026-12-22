import Link from "next/link";
import { menuData } from "@/components/Header/Header.constants";
import { toTestId } from "@/lib/testId";

type DesktopNavProps = { activeGroup: number };

/** The pill's section links, with a marker under the group on screen */
const DesktopNav = ({ activeGroup }: DesktopNavProps) => (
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
);

export default DesktopNav;
