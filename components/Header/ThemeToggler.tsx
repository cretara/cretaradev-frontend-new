import { useTheme } from "next-themes";
import MoonIcon from "@/components/Header/MoonIcon";
import SunIcon from "@/components/Header/SunIcon";
import { useMounted } from "@/lib/useMounted";

const ThemeToggler = () => {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const mounted = useMounted();

  if (!mounted) {
    return <div aria-hidden="true" className="size-11 rounded-full border border-line bg-glass" />;
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      data-testid="theme-toggle"
      type="button"
      className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-line-strong text-muted hover:border-probe hover:text-ink"
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      title={`Current: ${theme} (${resolvedTheme})`}
    >
      {isDark ? <SunIcon /> : <MoonIcon />}
    </button>
  );
};

export default ThemeToggler;
