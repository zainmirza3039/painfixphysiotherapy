import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

/** Accessible light/dark control shown inside the public navigation sidebar. */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";
  const label = isDark
    ? "Dark mode is on. Switch to light mode"
    : "Dark mode is off. Switch to dark mode";

  return (
    <button
      type="button"
      onClick={toggle}
      role="switch"
      aria-checked={isDark}
      aria-label={label}
      title={label}
      className={`flex min-h-11 w-full items-center justify-between gap-3 rounded-lg border border-border bg-background px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${className}`}
    >
      <span>Dark mode</span>
      <span className="flex items-center gap-2 text-muted-foreground">
        <span className="text-xs">{isDark ? "On" : "Off"}</span>
        {isDark ? (
          <Sun className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Moon className="h-4 w-4" aria-hidden="true" />
        )}
      </span>
    </button>
  );
}
