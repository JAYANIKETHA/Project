import React, { useState } from 'react';
import { useTasks } from '../hooks/useTasks';
import { TaskModal } from '../components/TaskModal';
import { 
  FiList, 
  FiCheckCircle, 
  FiClock, 
  FiTrendingUp, 
  FiPlus, 
  FiArrowRight, 
  FiAlertCircle 
} from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

export function Dashboard() {
  const { tasks, toggleComplete } = useTasks();
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Statistics calculations
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.status === 'completed' || (t.completed && !t.status)).length;
  const inProgressTasks = tasks.filter((t) => t.status === 'in-progress').length;
  const todoTasks = tasks.filter((t) => t.status === 'todo' || (!t.completed && !t.status && t.status !== 'in-progress')).length;
  const pendingTasks = totalTasks - completedTasks;
  const progressPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  // Priority count
  const highPriority = tasks.filter((t) => t.priority === 'high' && t.status !== 'completed').length;
  const mediumPriority = tasks.filter((t) => t.priority === 'medium' && t.status !== 'completed').length;
  const lowPriority = tasks.filter((t) => t.priority === 'low' && t.status !== 'completed').length;

  // Upcoming critical tasks (Pending, sorted by High priority first, then date)
  const criticalTasks = tasks
    .filter((t) => !t.completed)
    .sort((a, b) => {
      const priorityWeight = { high: 3, medium: 2, low: 1 };
      if (priorityWeight[b.priority] !== priorityWeight[a.priority]) {
        return priorityWeight[b.priority] - priorityWeight[a.priority];
      }
      return new Date(a.dueDate) - new Date(b.dueDate);
    })
    .slice(0, 3);

  // Quick stats card details
  const stats = [
    {
      title: 'Total Tasks',
      value: totalTasks,
      icon: FiList,
      color: 'from-blue-500 to-indigo-500',
      textColor: 'text-blue-500 dark:text-blue-400',
      bgColor: 'bg-blue-500/10',
    },
    {
      title: 'Completed',
      value: completedTasks,
      icon: FiCheckCircle,
      color: 'from-emerald-500 to-teal-500',
      textColor: 'text-emerald-500 dark:text-emerald-400',
      bgColor: 'bg-emerald-500/10',
    },
    {
      title: 'Pending Tasks',
      value: pendingTasks,
      icon: FiClock,
      color: 'from-amber-500 to-orange-500',
      textColor: 'text-amber-500 dark:text-amber-400',
      bgColor: 'bg-amber-500/10',
    },
    {
      title: 'Completion Rate',
      value: `${progressPercent}%`,
      icon: FiTrendingUp,
      color: 'from-brand-500 to-purple-500',
      textColor: 'text-brand-500 dark:text-brand-400',
      bgColor: 'bg-brand-500/10',
    },
  ];

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto animate-fade-in">
      {/* Header bar / Quick action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-800 dark:text-white leading-tight">
            Performance Overview
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1 font-sans">
            Here's a breakdown of your current productivity stats.
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-700 hover:to-indigo-700 text-white font-bold shadow-lg shadow-brand-500/10 hover:shadow-brand-500/20 transition-all"
        >
          <FiPlus className="w-5 h-5" />
          Add Task
        </button>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div 
              key={idx}
              className="glass-panel p-6 rounded-2xl relative overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5 border border-white/20 dark:border-slate-800/40"
            >
              {/* Background gradient pill */}
              <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${stat.color} opacity-[0.03] rounded-full translate-x-4 -translate-y-4`} />
              
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider font-sans">
                  {stat.title}
                </span>
                <div className={`p-2.5 rounded-xl ${stat.bgColor} ${stat.textColor}`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>

              <h3 className="text-3xl font-extrabold text-slate-900 dark:text-white leading-none">
                {stat.value}
              </h3>
            </div>
          );
        })}
      </div>

      {/* Main Content Dashboard layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Progress Ring and Priority Distribution */}
        <div className="lg:col-span-2 space-y-6">
          {/* Progress Circular Visualizer */}
          <div className="glass-panel p-6 rounded-2xl border border-white/20 dark:border-slate-800/40">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
              Completion Progress
            </h3>

            <div className="flex flex-col md:flex-row items-center justify-around gap-8 py-4">
              {/* SVG circular progress indicator */}
              <div className="relative w-40 h-40 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  {/* Track ring */}
                  <circle
                    cx="80"
                    cy="80"
                    r="68"
                    className="stroke-slate-100 dark:stroke-slate-800 fill-none"
                    strokeWidth="12"
                  />
                  {/* Progress ring */}
                  <circle
                    cx="80"
                    cy="80"
                    r="68"
                    className="stroke-brand-500 dark:stroke-brand-500 fill-none transition-all duration-1000 ease-out"
                    strokeWidth="12"
                    strokeDasharray={2 * Math.PI * 68}
                    strokeDashoffset={2 * Math.PI * 68 * (1 - progressPercent / 100)}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-3xl font-extrabold text-slate-800 dark:text-white">
                    {progressPercent}%
                  </span>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                    Done
                  </span>
                </div>
              </div>

              {/* Progress Summary and Details */}
              <div className="flex-1 space-y-4 max-w-sm w-full font-sans">
                <div>
                  <h4 className="text-md font-bold text-slate-800 dark:text-slate-200">
                    Productivity Status
                  </h4>
                  <p className="text-sm text-slate-400">
                    {progressPercent === 100 
                      ? 'Incredible! You have completed all scheduled tasks.'
                      : progressPercent >= 70
                      ? 'You are doing great! Keep push for remaining goals.'
                      : progressPercent >= 30
                      ? 'Steady progress. Plan your breaks and continue.'
                      : totalTasks > 0
                      ? 'Take the first step. Complete an active task to start.'
                      : 'Create tasks to see stats.'}
                  </p>
                </div>

                <div className="pt-2 grid grid-cols-3 gap-2.5">
                  <div className="border-l-4 border-blue-500 pl-2">
                    <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wide">To Do</span>
                    <p className="text-base font-bold text-slate-800 dark:text-slate-200">{todoTasks}</p>
                  </div>
                  <div className="border-l-4 border-amber-500 pl-2">
                    <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wide">In Progress</span>
                    <p className="text-base font-bold text-slate-800 dark:text-slate-200">{inProgressTasks}</p>
                  </div>
                  <div className="border-l-4 border-emerald-500 pl-2">
                    <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wide">Completed</span>
                    <p className="text-base font-bold text-slate-800 dark:text-slate-200">{completedTasks}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Priority Distribution */}
          <div className="glass-panel p-6 rounded-2xl border border-white/20 dark:border-slate-800/40">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
              Active Tasks by Priority
            </h3>

            <div className="space-y-4 font-sans">
              {/* High priority */}
              <div>
                <div className="flex justify-between text-sm font-semibold mb-1">
                  <span className="text-rose-500 flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                    High Priority
                  </span>
                  <span className="text-slate-600 dark:text-slate-300">{highPriority} pending</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
                  <div 
                    className="bg-rose-500 h-full rounded-full transition-all duration-500" 
                    style={{ width: `${totalTasks > 0 ? (highPriority / totalTasks) * 100 : 0}%` }}
                  />
                </div>
              </div>

              {/* Medium priority */}
              <div>
                <div className="flex justify-between text-sm font-semibold mb-1">
                  <span className="text-amber-500 flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                    Medium Priority
                  </span>
                  <span className="text-slate-600 dark:text-slate-300">{mediumPriority} pending</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
                  <div 
                    className="bg-amber-500 h-full rounded-full transition-all duration-500" 
                    style={{ width: `${totalTasks > 0 ? (mediumPriority / totalTasks) * 100 : 0}%` }}
                  />
                </div>
              </div>

              {/* Low priority */}
              <div>
                <div className="flex justify-between text-sm font-semibold mb-1">
                  <span className="text-blue-500 flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                    Low Priority
                  </span>
                  <span className="text-slate-600 dark:text-slate-300">{lowPriority} pending</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
                  <div 
                    className="bg-blue-500 h-full rounded-full transition-all duration-500" 
                    style={{ width: `${totalTasks > 0 ? (lowPriority / totalTasks) * 100 : 0}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Upcoming & Critical Tasks */}
        <div className="glass-panel p-6 rounded-2xl border border-white/20 dark:border-slate-800/40 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Upcoming Critical
              </h3>
              <button 
                onClick={() => navigate('/tasks')}
                className="text-xs text-brand-600 dark:text-brand-400 hover:text-brand-700 font-bold flex items-center gap-1 hover:underline transition-all"
              >
                View All
                <FiArrowRight />
              </button>
            </div>

            {criticalTasks.length > 0 ? (
              <div className="space-y-4 font-sans">
                {criticalTasks.map((task) => {
                  let priorityColor = 'border-blue-500 bg-blue-50 text-blue-700 dark:bg-blue-950/20 dark:text-blue-400';
                  if (task.priority === 'high') {
                    priorityColor = 'border-rose-500 bg-rose-50 text-rose-700 dark:bg-rose-950/20 dark:text-rose-400';
                  } else if (task.priority === 'medium') {
                    priorityColor = 'border-amber-500 bg-amber-50 text-amber-700 dark:bg-amber-950/20 dark:text-amber-400';
                  }

                  return (
                    <div 
                      key={task.id}
                      className="p-4 rounded-xl border border-slate-100 dark:border-slate-800/50 bg-slate-50/50 dark:bg-slate-950/20 flex gap-3 items-start hover:border-brand-200 dark:hover:border-brand-900/40 transition-all duration-300 group"
                    >
                      <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => toggleComplete(task.id)}
                        className="mt-1 w-4.5 h-4.5 rounded-lg text-brand-600 border-slate-300 focus:ring-brand-500 focus:ring-opacity-50 cursor-pointer"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 truncate group-hover:text-brand-500 transition-colors">
                          {task.title}
                        </h4>
                        <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 flex items-center gap-1.5">
                          <FiClock className="w-3.5 h-3.5" />
                          <span>Due: {task.dueDate}</span>
                        </p>
                        <div className="mt-2.5 flex items-center gap-2">
                          <span className={`px-2 py-0.5 text-[9px] font-bold rounded-md uppercase border ${priorityColor}`}>
                            {task.priority}
                          </span>
                          <span className="text-[10px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 px-2 py-0.5 rounded-md">
                            {task.category}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="p-4 bg-emerald-50 dark:bg-emerald-950/20 rounded-full text-emerald-500 mb-4">
                  <FiCheckCircle className="w-8 h-8" />
                </div>
                <h4 className="text-md font-bold text-slate-700 dark:text-slate-300">
                  No Critical Tasks
                </h4>
                <p className="text-xs text-slate-400 mt-1 max-w-[200px]">
                  All high priority tasks are complete! Add a task or enjoy your day.
                </p>
              </div>
            )}
          </div>

          <div className="mt-8 pt-4 border-t border-slate-100 dark:border-slate-800/50">
            <div className="p-4 rounded-xl bg-gradient-to-br from-brand-600 to-indigo-600 text-white flex justify-between items-center">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider opacity-85">Daily Status</p>
                <p className="text-sm font-bold mt-0.5">Tasks completed: {completedTasks}</p>
              </div>
              <div className="flex items-center gap-1 text-xs font-bold bg-white/10 px-2.5 py-1.5 rounded-lg border border-white/10">
                <FiAlertCircle />
                Active: {pendingTasks}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Add Task Modal */}
      <TaskModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
