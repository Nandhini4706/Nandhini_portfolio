import { Moon, Sun } from 'lucide-react'

export default function ThemeToggle({ theme, toggleTheme }) {
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={isDark}
      className="relative inline-flex h-8 w-14 items-center rounded-full border border-navy-200 dark:border-navy-700 bg-navy-50 dark:bg-navy-800 transition-colors duration-300 shrink-0"
    >
      <span
        className={`absolute left-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-white dark:bg-navy-950 shadow-sm transition-transform duration-300 ease-out ${
          isDark ? 'translate-x-6' : 'translate-x-0'
        }`}
      >
        {isDark ? (
          <Moon className="h-3.5 w-3.5 text-accent-400" strokeWidth={2} />
        ) : (
          <Sun className="h-3.5 w-3.5 text-accent-500" strokeWidth={2} />
        )}
      </span>
    </button>
  )
}
