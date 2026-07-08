import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FiArrowRight, 
  FiCheckSquare, 
  FiGrid, 
  FiCalendar, 
  FiMoon, 
  FiZap, 
  FiShield 
} from 'react-icons/fi';

export function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col justify-between font-sans bg-slate-50 dark:bg-slate-950 overflow-y-auto">
      {/* Hero Section */}
      <section className="relative flex-1 flex flex-col justify-center items-center px-6 py-20 text-center max-w-5xl mx-auto overflow-hidden">
        {/* Glow Effects in Background */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-500/10 dark:bg-brand-500/5 rounded-full blur-[80px] -z-10 animate-pulse-glow" />
        <div className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-indigo-500/10 dark:bg-indigo-500/5 rounded-full blur-[80px] -z-10" />

        {/* Tagline */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-500/10 text-brand-600 dark:text-brand-400 text-xs font-bold mb-8 border border-brand-500/20 animate-fade-in shadow-sm">
          <FiZap className="w-4 h-4 text-brand-500" />
          <span>Supercharge Your Productivity</span>
        </div>

        {/* Heading */}
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6 leading-tight max-w-4xl animate-slide-up">
          Manage Your Work Better with{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-indigo-600 dark:from-brand-400 dark:to-indigo-400">
            TaskFlow
          </span>
        </h1>

        {/* Subtext */}
        <p className="text-lg text-slate-500 dark:text-slate-400 mb-10 max-w-2xl leading-relaxed animate-slide-up">
          An intuitive, feature-rich task planner and analytics platform. Organize tasks, track completion percentages, schedule dates using calendar grids, and optimize your work schedule.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center animate-slide-up">
          <button
            onClick={() => navigate('/dashboard')}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-700 hover:to-indigo-700 text-white font-bold shadow-lg shadow-brand-500/20 hover:shadow-xl hover:shadow-brand-500/30 transition-all duration-300 flex items-center justify-center gap-2"
          >
            Open Dashboard
            <FiArrowRight className="w-5 h-5" />
          </button>
          <button
            onClick={() => navigate('/tasks')}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/40 text-slate-700 dark:text-slate-300 font-bold hover:bg-slate-50 dark:hover:bg-slate-900/60 transition-colors"
          >
            Manage Tasks
          </button>
        </div>

        {/* Custom Mockup Showcase */}
        <div className="mt-16 w-full glass-panel rounded-3xl p-4 md:p-6 shadow-2xl border border-white/20 dark:border-slate-800/40 animate-slide-up">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800/50 pb-4 mb-4">
            <div className="flex gap-2">
              <span className="w-3.5 h-3.5 rounded-full bg-rose-500/80" />
              <span className="w-3.5 h-3.5 rounded-full bg-amber-500/80" />
              <span className="w-3.5 h-3.5 rounded-full bg-emerald-500/80" />
            </div>
            <div className="px-4 py-1 rounded-lg bg-slate-100 dark:bg-slate-950/60 text-xs text-slate-400">
              taskflow-app.local
            </div>
            <div className="w-6" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left font-sans">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/40 border border-slate-100 dark:border-slate-800/20">
              <p className="text-xs text-slate-400 font-semibold mb-1">Completion Rate</p>
              <h3 className="text-2xl font-bold text-slate-800 dark:text-white">87%</h3>
              <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full mt-2 overflow-hidden">
                <div className="bg-brand-500 h-full rounded-full w-[87%]" />
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/40 border border-slate-100 dark:border-slate-800/20">
              <p className="text-xs text-slate-400 font-semibold mb-1">Total Tasks</p>
              <h3 className="text-2xl font-bold text-slate-800 dark:text-white">12 Active</h3>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/40 border border-slate-100 dark:border-slate-800/20">
              <p className="text-xs text-slate-400 font-semibold mb-1">Focus Score</p>
              <h3 className="text-2xl font-bold text-emerald-500">Excellent</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="bg-white/40 dark:bg-slate-900/10 border-t border-b border-slate-100 dark:border-slate-900/50 py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-4">
              Everything You Need in One Screen
            </h2>
            <p className="text-slate-500 dark:text-slate-400">
              Stop juggling between tabs. TaskFlow gives you complete task editing power alongside graphical reports and clean visual analytics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Feature 1 */}
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/60 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-brand-500/10 dark:bg-brand-500/5 text-brand-600 dark:text-brand-400 flex items-center justify-center mb-5">
                <FiCheckSquare className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Smart Tasks</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                Add, edit, filter, search, and delete tasks instantly. Mark items completed to keep trackers in sync.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/60 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-violet-500/10 dark:bg-violet-500/5 text-violet-600 dark:text-violet-400 flex items-center justify-center mb-5">
                <FiGrid className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Visual Statistics</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                A gorgeous dashboard depicting pending metrics, completion gauges, and priority distributions.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/60 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 dark:bg-emerald-500/5 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-5">
                <FiCalendar className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Calendar Sync</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                Map upcoming deadlines on a responsive month-view calendar. Click specific dates to view tasks.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/60 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 dark:bg-indigo-500/5 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-5">
                <FiMoon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Interactive Themes</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                Switch between light and dark mode templates. Persist preference automatically.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-6 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="text-xs font-bold text-brand-600 dark:text-brand-400 uppercase tracking-widest block mb-3">
            Our Philosophy
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-6 leading-tight">
            Simplify Planning, Amplify Productivity
          </h2>
          <p className="text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
            TaskFlow is engineered to remove visual clutter and let you focus entirely on your work goals. By providing offline-first local data syncing, you don't have to wait for database connection timeouts or page loading latency.
          </p>
          <div className="space-y-4">
            <div className="flex gap-3">
              <div className="p-1 h-fit rounded-lg bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400">
                <FiShield className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-slate-800 dark:text-white">100% Privacy Focused</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400">Your details never leave your device. All data is cached directly in your local browser sandbox.</p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="p-1 h-fit rounded-lg bg-indigo-100 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400">
                <FiZap className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-slate-800 dark:text-white">Zero Latency Operations</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400">Blazing fast component updates without blocking network requests.</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* About graphic card */}
        <div className="relative p-8 glass-panel rounded-3xl overflow-hidden border border-white/20 dark:border-slate-800/40 bg-gradient-to-tr from-brand-50/50 to-indigo-50/50 dark:from-slate-900/30 dark:to-slate-900/10">
          <div className="space-y-4">
            <div className="flex justify-between items-center bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-100 dark:border-slate-800/40 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="w-4 h-4 rounded-full border-2 border-slate-300" />
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Set up responsive routes</span>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] bg-brand-100 text-brand-700 dark:bg-brand-950/60 dark:text-brand-400 font-bold uppercase">Dev</span>
            </div>
            
            <div className="flex justify-between items-center bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-100 dark:border-slate-800/40 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="w-4 h-4 rounded-full border-2 border-slate-300" />
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Integrate Dark Mode toggler</span>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] bg-violet-100 text-violet-700 dark:bg-violet-950/60 dark:text-violet-400 font-bold uppercase">Design</span>
            </div>

            <div className="opacity-60 flex justify-between items-center bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-100 dark:border-slate-800/40 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="w-4 h-4 rounded-full bg-brand-500 border-2 border-brand-500 flex items-center justify-center text-white">
                  ✓
                </span>
                <span className="text-sm font-semibold text-slate-500 dark:text-slate-400 line-through">Launch task tracker plan</span>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400 font-bold uppercase">Work</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200/60 dark:border-slate-900/60 bg-white/40 dark:bg-slate-950/40 py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-500 to-indigo-600 flex items-center justify-center text-white">
              <FiZap className="w-4 h-4" />
            </div>
            <span className="text-md font-bold text-slate-800 dark:text-white">TaskFlow</span>
          </div>

          <div className="flex gap-6 text-sm text-slate-500 dark:text-slate-400">
            <span className="hover:text-brand-500 cursor-pointer transition-colors" onClick={() => navigate('/dashboard')}>Dashboard</span>
            <span className="hover:text-brand-500 cursor-pointer transition-colors" onClick={() => navigate('/tasks')}>Tasks</span>
            <span className="hover:text-brand-500 cursor-pointer transition-colors" onClick={() => navigate('/calendar')}>Calendar</span>
            <span className="hover:text-brand-500 cursor-pointer transition-colors" onClick={() => navigate('/profile')}>Profile</span>
          </div>

          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} TaskFlow Dashboard. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
