import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      type="button"
      className="group relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-surface text-ink-secondary hover:border-ink/40 hover:text-ink transition-all duration-200 active:scale-95"
      aria-label="Toggle theme"
      title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
    >
      {theme === 'light' ? (
        <Moon className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-12" />
      ) : (
        <Sun className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
      )}
    </button>
  );
};

export default ThemeToggle;
