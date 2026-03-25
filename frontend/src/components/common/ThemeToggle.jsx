import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import clsx from 'clsx';

/**
 * Premium Theme Toggle Component
 * Implements a high-end, pill-shaped slider design for tactile user feedback.
 */
const ThemeToggle = () => {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className={clsx(
        "relative flex items-center p-1 w-[4.5rem] h-9 rounded-full transition-all duration-300 border shadow-inner overflow-hidden",
        isDarkMode 
          ? "bg-[#030305] border-[var(--color-primary-border)] shadow-[inset_0_2px_4px_rgba(0,0,0,0.6)]" 
          : "bg-blue-50/50 border-blue-200 shadow-[inset_0_2px_4px_rgba(0,0,0,0.05)]"
      )}
      aria-label="Toggle theme"
    >
      {/* Background Graphic Layers */}
      <div className={clsx(
        "absolute inset-0 transition-opacity duration-500",
        isDarkMode ? "opacity-100 bg-[radial-gradient(circle_at_50%_50%,_rgba(0,240,255,0.05),_transparent_70%)]" : "opacity-0"
      )} />
      <div className={clsx(
        "absolute inset-0 transition-opacity duration-500",
        !isDarkMode ? "opacity-100 bg-gradient-to-r from-blue-100/30 to-amber-50/30" : "opacity-0"
      )} />

      {/* Sliding Thumb Container */}
      <div className={clsx(
        "relative z-10 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-500 cubic-bezier(0.34, 1.56, 0.64, 1)",
        isDarkMode 
          ? "translate-x-8 bg-[#0a0a0f] border border-[var(--color-primary)] shadow-[0_0_12px_rgba(0,240,255,0.3)]" 
          : "translate-x-0 bg-white border border-amber-200 shadow-md"
      )}>
        {isDarkMode ? (
          <Moon className="w-3.5 h-3.5 text-[var(--color-primary)] animate-in spin-in-180 duration-500" />
        ) : (
          <Sun className="w-4 h-4 text-amber-500 animate-in spin-in-90 duration-500" />
        )}
      </div>
      
      {/* Track Indicator Icons (Opposite Side) */}
      <div className={clsx(
        "absolute right-2 font-black transition-all duration-500",
        isDarkMode ? "opacity-0 translate-x-4" : "opacity-100 translate-x-0"
      )}>
        <Moon className="w-3.5 h-3.5 text-blue-200" />
      </div>
      <div className={clsx(
        "absolute left-2 font-black transition-all duration-500",
        !isDarkMode ? "opacity-0 -translate-x-4" : "opacity-100 translate-x-0"
      )}>
        <Sun className="w-3.5 h-3.5 text-zinc-600" />
      </div>
    </button>
  );
};

export default ThemeToggle;
