import React, { useState } from 'react';
import { useTasks } from '../hooks/useTasks';
import { 
  FiUser, 
  FiMail, 
  FiBriefcase, 
  FiAward, 
  FiEdit, 
  FiCheck, 
  FiX, 
  FiTrendingUp, 
  FiTarget, 
  FiLayers 
} from 'react-icons/fi';

export function Profile() {
  const { profile, updateProfile, tasks } = useTasks();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ ...profile });

  // Calculate task-based statistics for profile
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.completed).length;
  const efficiencyScore = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  // Calculate category distribution of completed tasks
  const categoryStats = React.useMemo(() => {
    const stats = {};
    tasks.forEach(task => {
      if (task.completed) {
        stats[task.category] = (stats[task.category] || 0) + 1;
      }
    });
    return Object.entries(stats).map(([category, count]) => ({
      category,
      count
    })).sort((a, b) => b.count - a.count);
  }, [tasks]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'dailyGoal' ? parseInt(value, 10) || 0 : value,
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile(formData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData({ ...profile });
    setIsEditing(false);
  };

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto animate-fade-in">
      {/* Page Header */}
      <div className="border-b border-slate-100 dark:border-slate-800/50 pb-5">
        <h2 className="text-3xl font-extrabold text-slate-800 dark:text-white">
          My Account
        </h2>
        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1 font-sans">
          Update your developer details and inspect productivity stats.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Profile Card */}
        <div className="glass-panel p-6 rounded-2xl border border-white/20 dark:border-slate-800/50 h-fit">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-slate-800 dark:text-white font-sans">
              Personal Information
            </h3>
            {!isEditing && (
              <button
                onClick={() => setIsEditing(true)}
                className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 text-brand-600 dark:text-brand-400 hover:text-brand-700 transition-colors flex items-center gap-1.5 text-xs font-bold font-sans"
              >
                <FiEdit className="w-4 h-4" />
                Edit
              </button>
            )}
          </div>

          {isEditing ? (
            /* Edit Mode Form */
            <form onSubmit={handleSave} className="space-y-4 text-left font-sans text-sm">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase mb-1">
                  Avatar URL
                </label>
                <input
                  type="text"
                  name="avatar"
                  value={formData.avatar}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-250 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500/50 transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-250 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500/50 transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase mb-1">
                  Job Title
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-250 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500/50 transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-250 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500/50 transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase mb-1">
                  Biography
                </label>
                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-250 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500/50 transition-all resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase mb-1">
                  Daily Tasks Goal
                </label>
                <input
                  type="number"
                  name="dailyGoal"
                  value={formData.dailyGoal}
                  onChange={handleInputChange}
                  min={1}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-250 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500/50 transition-all"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="submit"
                  className="flex-1 flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-white bg-emerald-500 hover:bg-emerald-600 font-bold transition-all"
                >
                  <FiCheck className="w-4 h-4" />
                  Save
                </button>
                <button
                  type="button"
                  onClick={handleCancel}
                  className="flex-1 flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-205 text-slate-650 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-350 dark:hover:bg-slate-900 font-bold transition-all"
                >
                  <FiX className="w-4 h-4" />
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            /* Read-Only Profile View */
            <div className="flex flex-col items-center text-center font-sans space-y-6">
              {/* Profile Image */}
              <div className="relative">
                <img
                  src={profile.avatar}
                  alt={profile.name}
                  className="w-28 h-28 rounded-3xl object-cover ring-4 ring-brand-500/10 shadow-lg"
                />
                <span className="absolute bottom-0 right-0 p-1.5 rounded-xl bg-gradient-to-tr from-brand-600 to-indigo-600 text-white shadow-md">
                  <FiAward className="w-4 h-4" />
                </span>
              </div>

              {/* Name & Title */}
              <div>
                <h4 className="text-xl font-bold text-slate-900 dark:text-white">
                  {profile.name}
                </h4>
                <p className="text-sm font-semibold text-brand-600 dark:text-brand-400 mt-1">
                  {profile.title}
                </p>
              </div>

              {/* Bio description */}
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed px-2">
                {profile.bio || 'This user is busy managing tasks.'}
              </p>

              <div className="h-px w-full bg-slate-100 dark:bg-slate-800/60" />

              {/* Attributes Details list */}
              <div className="w-full text-left space-y-4 text-xs font-semibold">
                <div className="flex items-center gap-3 text-slate-650 dark:text-slate-300">
                  <FiMail className="w-4 h-4 text-slate-400" />
                  <span className="truncate">{profile.email}</span>
                </div>
                <div className="flex items-center gap-3 text-slate-650 dark:text-slate-300">
                  <FiBriefcase className="w-4 h-4 text-slate-400" />
                  <span>{profile.title}</span>
                </div>
                <div className="flex items-center gap-3 text-slate-650 dark:text-slate-300">
                  <FiTarget className="w-4 h-4 text-slate-400" />
                  <span>Daily Target: {profile.dailyGoal} tasks</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Statistics & Achievements */}
        <div className="lg:col-span-2 space-y-6 text-left">
          {/* Stats summary banner */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 font-sans">
            <div className="glass-panel p-5 rounded-2xl border border-white/20 dark:border-slate-800/50">
              <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider mb-2">Total Tasks</span>
              <h3 className="text-3xl font-extrabold text-slate-800 dark:text-white leading-none">{totalTasks}</h3>
            </div>
            <div className="glass-panel p-5 rounded-2xl border border-white/20 dark:border-slate-800/50">
              <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider mb-2">Completed Tasks</span>
              <h3 className="text-3xl font-extrabold text-emerald-500 leading-none">{completedTasks}</h3>
            </div>
            <div className="glass-panel p-5 rounded-2xl border border-white/20 dark:border-slate-800/50">
              <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider mb-2">Efficiency Rating</span>
              <h3 className="text-3xl font-extrabold text-brand-500 leading-none">{efficiencyScore}%</h3>
            </div>
          </div>

          {/* Productivity progress */}
          <div className="glass-panel p-6 rounded-2xl border border-white/20 dark:border-slate-800/50 font-sans">
            <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-6 flex items-center gap-2">
              <FiTrendingUp className="text-brand-500" />
              Efficiency Level
            </h3>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-bold mb-1.5 text-slate-650 dark:text-slate-350">
                  <span>Task Completion Ratio</span>
                  <span>{completedTasks} / {totalTasks} Completed</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-850 h-3 rounded-full overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-brand-500 to-indigo-600 h-full rounded-full transition-all duration-1000"
                    style={{ width: `${efficiencyScore}%` }}
                  />
                </div>
              </div>

              <p className="text-xs text-slate-450 dark:text-slate-400 leading-relaxed pt-2">
                This efficiency score highlights the ratio of tasks completed compared to tasks created. Aim for 70% or more to maintain a healthy workflow.
              </p>
            </div>
          </div>

          {/* Category distribution */}
          <div className="glass-panel p-6 rounded-2xl border border-white/20 dark:border-slate-800/50 font-sans">
            <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-6 flex items-center gap-2">
              <FiLayers className="text-brand-500" />
              Completed Tasks by Category
            </h3>

            {categoryStats.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {categoryStats.map((item, idx) => (
                  <div 
                    key={idx}
                    className="p-4 rounded-xl border border-slate-100 dark:border-slate-800/40 bg-slate-50/50 dark:bg-slate-950/20 flex items-center justify-between"
                  >
                    <span className="text-sm font-semibold text-slate-700 dark:text-slate-350">
                      {item.category}
                    </span>
                    <span className="px-2.5 py-1 text-xs font-bold rounded-lg bg-brand-500/10 text-brand-650 dark:bg-brand-500/20 dark:text-brand-400">
                      {item.count} items
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-12 text-center text-slate-400 dark:text-slate-500 text-xs font-medium">
                No categories analytics available. Mark tasks as complete to populate details.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
