import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

const noopSubscribe = () => () => {};

export function getPrefersColorScheme(): "dark" | "light" | "no-preference" {
  if (
    globalThis.window === undefined ||
    typeof globalThis.matchMedia !== "function"
  ) {
    return "no-preference";
  }

  const darkSchemeMediaQuery = globalThis.matchMedia(
    "(prefers-color-scheme: dark)",
  );
  if (darkSchemeMediaQuery.matches) return "dark";
  const lightSchemeMediaQuery = globalThis.matchMedia(
    "(prefers-color-scheme: light)",
  );
  if (lightSchemeMediaQuery.matches) return "light";
  return "no-preference";
}

const ThemeToggler = () => {
  const { theme, setTheme, resolvedTheme } = useTheme();
  // true only after hydration; false on server and first client render
  const mounted = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );

  if (!mounted) {
    return <div aria-hidden="true" className="size-11 rounded-full border border-line bg-glass" />;
  }

  const isDark = resolvedTheme === "dark";

  const toggleTheme = () => {
    const newTheme = isDark ? "light" : "dark";
    setTheme(newTheme);
  };

  return (
    <button
      onClick={toggleTheme}
      data-testid="theme-toggle"
      type="button"
      className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-line-strong text-muted hover:border-probe hover:text-ink"
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      title={`Current: ${theme} (${resolvedTheme})`}
    >
      {isDark ? (
        <svg
          viewBox="0 0 25 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="size-4.5"
          aria-hidden="true"
        >
          {/* Sun icon */}
          <circle
            cx="12.5"
            cy="12"
            r="5"
            stroke="currentColor"
            strokeWidth="2"
          />
          <g stroke="currentColor" strokeWidth="2">
            <line x1="12.5" y1="1" x2="12.5" y2="4" />
            <line x1="12.5" y1="20" x2="12.5" y2="23" />
            <line x1="4.22" y1="4.22" x2="6.34" y2="6.34" />
            <line x1="18.66" y1="18.66" x2="20.78" y2="20.78" />
            <line x1="1" y1="12" x2="4" y2="12" />
            <line x1="21" y1="12" x2="24" y2="12" />
            <line x1="4.22" y1="19.78" x2="6.34" y2="17.66" />
            <line x1="18.66" y1="5.34" x2="20.78" y2="3.22" />
          </g>
        </svg>
      ) : (
        <svg
          viewBox="0 0 23 23"
          className="size-4.5"
          fill="none"
          aria-hidden="true"
        >
          {/* Moon icon */}
          <path
            d="M9.55 1.5C5.8 1.5 1.3 5.25 1.3 11.25C1.3 17.25 5.8 21.75 11.8 21.75C17.8 21.75 21.55 17.25 21.55 13.5C13.3 18.75 4.3 9.75 9.55 1.5Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </button>
  );
};

export default ThemeToggler;
