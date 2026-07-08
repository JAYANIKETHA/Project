import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  FiHome, 
  FiGrid, 
  FiCheckSquare, 
  FiCalendar, 
  FiUser, 
  FiX, 
  FiZap 
} from 'react-icons/fi';

export function Sidebar({ mobileOpen, setMobileOpen }) {
  const menuItems = [
    { name: 'Home', path: '/', icon: FiHome },
    { name: 'Dashboard', path: '/dashboard', icon: FiGrid },
    { name: 'Task Manager', path: '/tasks', icon: FiCheckSquare },
    { name: 'Calendar View', path: '/calendar', icon: FiCalendar },
    { name: 'Profile', path: '/profile', icon: FiUser },
  ];

  const activeStyle = "flex items-center gap-3 px-4 py-3 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 text-white font-medium shadow-md shadow-brand-500/20 dark:shadow-none transition-all duration-300";
  const inactiveStyle = "flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-all duration-300";

  return (
    <>
      {/* Mobile Sidebar Overlay */}
      {mobileOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar Panel */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-40 w-64 glass-panel border-r border-white/20 dark:border-slate-800/50 flex flex-col justify-between transition-transform duration-300 lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col gap-8 p-6">
          {/* Logo */}
          <div className="flex items-center justify-between">
            <NavLink to="/" className="flex items-center gap-3" onClick={() => setMobileOpen(false)}>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-500 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-brand-500/20">
                <FiZap className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-indigo-600 dark:from-brand-400 dark:to-indigo-400">
                  TaskFlow
                </span>
                <span className="block text-[10px] text-slate-400 tracking-wider uppercase font-bold">
                  Dashboard
                </span>
              </div>
            </NavLink>
            <button
              onClick={() => setMobileOpen(false)}
              className="lg:hidden p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
            >
              <FiX className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col gap-1.5">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  end={item.path === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) => (isActive ? activeStyle : inactiveStyle)}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  <span className="text-sm">{item.name}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer info */}
        <div className="p-6 border-t border-slate-100 dark:border-slate-800/50">
          <div className="flex items-center gap-3 p-2 rounded-xl bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800/30">
            <div className="w-8 h-8 rounded-lg bg-brand-100 dark:bg-brand-950 flex items-center justify-center text-brand-600 dark:text-brand-400 text-xs font-bold font-sans">
              TF
            </div>
            <div>
              <p className="text-xs font-bold text-slate-700 dark:text-slate-300">TaskFlow v1.0</p>
              <p className="text-[10px] text-slate-400">Offline Enabled</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
