import React from 'react';
import { useLocation } from 'react-router-dom';
import { useTasks } from '../hooks/useTasks';
import { FiMenu, FiSun, FiMoon } from 'react-icons/fi';

export function Navbar({ setMobileOpen }) {
  const { theme, toggleTheme, profile } = useTasks();
  const location = useLocation();

  // Determine page title based on pathname
  const getPageTitle = () => {
    switch (location.pathname) {
      case '/':
        return 'Home';
      case '/dashboard':
        return 'Dashboard';
      case '/tasks':
        return 'Task Manager';
      case '/calendar':
        return 'Calendar View';
      case '/profile':
        return 'Profile';
      default:
        return 'TaskFlow';
    }
  };

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between px-6 py-4 glass-panel border-b border-white/20 dark:border-slate-800/50 bg-white/70 dark:bg-slate-950/70">
      <div className="flex items-center gap-4">
        {/* Toggle Mobile Menu */}
        <button
          onClick={() => setMobileOpen(true)}
          className="lg:hidden p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-300 transition-colors"
        >
          <FiMenu className="w-5 h-5" />
        </button>

        {/* Title / Breadcrumbs */}
        <div>
          <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
            Workspace
          </span>
          <h1 className="text-xl font-extrabold text-slate-800 dark:text-white capitalize leading-tight">
            {getPageTitle()}
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Theme Toggle Button */}
        <button
          onClick={toggleTheme}
          className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-300 hover:text-brand-500 dark:hover:text-brand-400 transition-all duration-300"
          aria-label="Toggle Theme"
        >
          {theme === 'dark' ? (
            <FiSun className="w-5 h-5 animate-pulse-subtle" />
          ) : (
            <FiMoon className="w-5 h-5" />
          )}
        </button>

        <div className="h-6 w-px bg-slate-200 dark:bg-slate-800" />

        {/* Profile Summary */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:block text-right">
            <p className="text-sm font-bold text-slate-700 dark:text-slate-200 leading-tight">
              {profile.name}
            </p>
            <p className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 leading-none">
              {profile.title}
            </p>
          </div>
          <img
            src={profile.avatar}
            alt={profile.name}
            className="w-10 h-10 rounded-xl object-cover ring-2 ring-brand-500/20"
          />
        </div>
      </div>
    </header>
  );
}
