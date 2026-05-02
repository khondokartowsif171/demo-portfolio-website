import { motion } from "framer-motion";

interface ThemeToggleProps {
  theme: "light" | "dark";
  onToggle: () => void;
}

export default function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  return (
    <button
      onClick={onToggle}
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
      className="relative inline-flex h-8 w-14 items-center rounded-full border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-1 transition-colors duration-300 hover:border-[var(--color-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
    >
      {/* Icons */}
      <span className="absolute left-1.5 text-xs" aria-hidden="true">
        ☀️
      </span>
      <span className="absolute right-1.5 text-xs" aria-hidden="true">
        🌙
      </span>
      {/* Sliding pill */}
      <motion.span
        layout
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className={`z-10 h-6 w-6 rounded-full bg-white shadow-sm dark:bg-slate-800 ${
          theme === "dark" ? "ml-auto" : ""
        }`}
      />
    </button>
  );
}
