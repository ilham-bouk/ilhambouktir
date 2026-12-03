import { Moon, Sun } from "lucide-react";
import useTheme from "../../hooks/useTheme.js";

export default function ThemeToggle() {
  const { dark, toggle } = useTheme();

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={dark}
      aria-label="Dark mode"
      className="grid size-10 cursor-pointer place-items-center rounded-full border border-border bg-surface text-text transition hover:text-link"
    >
      {dark ? (
        <Sun aria-hidden="true" size={20} />
      ) : (
        <Moon aria-hidden="true" size={20} />
      )}
    </button>
  );
}