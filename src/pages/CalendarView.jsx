import React, { useState, useMemo } from 'react';
import { useTasks } from '../hooks/useTasks';
import { 
  FiChevronLeft, 
  FiChevronRight, 
  FiCalendar, 
  FiCheckCircle, 
  FiClock, 
  FiPlus, 
  FiInbox 
} from 'react-icons/fi';
import { TaskModal } from '../components/TaskModal';

export function CalendarView() {
  const { tasks, toggleComplete } = useTasks();
  const [selectedDate, setSelectedDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [currentMonth, setCurrentMonth] = useState(() => new Date());
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Month information
  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth(); // 0-indexed

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  // Go to previous month
  const prevMonth = () => {
    setCurrentMonth(new Date(year, month - 1, 1));
  };

  // Go to next month
  const nextMonth = () => {
    setCurrentMonth(new Date(year, month + 1, 1));
  };

  // Generate calendar days
  const calendarDays = useMemo(() => {
    const firstDayIndex = new Date(year, month, 1).getDay(); // Day of week (0-6)
    const totalDays = new Date(year, month + 1, 0).getDate(); // Total days in this month
    const totalDaysLastMonth = new Date(year, month, 0).getDate(); // Total days in previous month

    const days = [];

    // 1. Fill previous month padding days (marked as outerMonth)
    for (let i = firstDayIndex - 1; i >= 0; i--) {
      const prevDay = totalDaysLastMonth - i;
      const prevMonthObj = month === 0 ? 11 : month - 1;
      const prevYearObj = month === 0 ? year - 1 : year;
      const dateStr = `${prevYearObj}-${String(prevMonthObj + 1).padStart(2, '0')}-${String(prevDay).padStart(2, '0')}`;
      days.push({
        day: prevDay,
        dateString: dateStr,
        isCurrentMonth: false,
      });
    }

    // 2. Fill current month days
    for (let i = 1; i <= totalDays; i++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
      days.push({
        day: i,
        dateString: dateStr,
        isCurrentMonth: true,
      });
    }

    // 3. Fill next month padding days
    const remainingCells = 42 - days.length; // standard 6-row grid (7x6=42)
    for (let i = 1; i <= remainingCells; i++) {
      const nextMonthObj = month === 11 ? 0 : month + 1;
      const nextYearObj = month === 11 ? year + 1 : year;
      const dateStr = `${nextYearObj}-${String(nextMonthObj + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
      days.push({
        day: i,
        dateString: dateStr,
        isCurrentMonth: false,
      });
    }

    return days;
  }, [year, month]);

  // Today's date string
  const todayStr = useMemo(() => new Date().toISOString().split('T')[0], []);

  // Map tasks to dates
  const taskMap = useMemo(() => {
    const map = {};
    tasks.forEach((task) => {
      if (!map[task.dueDate]) {
        map[task.dueDate] = [];
      }
      map[task.dueDate].push(task);
    });
    return map;
  }, [tasks]);

  // Tasks due on selected date
  const selectedDateTasks = taskMap[selectedDate] || [];

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto animate-fade-in">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800/50 pb-5">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-800 dark:text-white">
            Calendar View
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1 font-sans">
            Schedule deadlines, review upcoming milestones, and track timelines.
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-700 hover:to-indigo-700 text-white font-bold shadow-lg shadow-brand-500/10"
        >
          <FiPlus className="w-5 h-5" />
          Add Task
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar Grid Container (Left Column) */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-2xl border border-white/20 dark:border-slate-800/50">
          {/* Calendar Header Navigation */}
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2 font-sans">
              <FiCalendar className="text-brand-500" />
              {monthNames[month]} {year}
            </h3>
            
            <div className="flex items-center gap-1.5">
              <button
                onClick={prevMonth}
                className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-400 transition-all"
              >
                <FiChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => setCurrentMonth(new Date())}
                className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 text-xs font-bold text-slate-600 dark:text-slate-400 transition-all font-sans"
              >
                Today
              </button>
              <button
                onClick={nextMonth}
                className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-400 transition-all"
              >
                <FiChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Weekdays Labels */}
          <div className="grid grid-cols-7 gap-2 mb-2 text-center text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider font-sans">
            <div>Sun</div>
            <div>Mon</div>
            <div>Tue</div>
            <div>Wed</div>
            <div>Thu</div>
            <div>Fri</div>
            <div>Sat</div>
          </div>

          {/* Monthly Days Grid */}
          <div className="grid grid-cols-7 gap-2">
            {calendarDays.map((cell, index) => {
              const dayTasks = taskMap[cell.dateString] || [];
              const pendingCount = dayTasks.filter(t => !t.completed).length;
              const completedCount = dayTasks.filter(t => t.completed).length;

              const isSelected = selectedDate === cell.dateString;
              const isToday = todayStr === cell.dateString;

              return (
                <button
                  key={index}
                  onClick={() => setSelectedDate(cell.dateString)}
                  className={`relative min-h-[72px] p-2 flex flex-col justify-between items-start rounded-xl border text-left transition-all ${
                    !cell.isCurrentMonth
                      ? 'text-slate-350 dark:text-slate-700 bg-slate-50/20 dark:bg-slate-900/10 border-slate-100 dark:border-slate-900/40 opacity-40'
                      : 'text-slate-800 dark:text-slate-200'
                  } ${
                    isToday
                      ? 'border-brand-500 dark:border-brand-500/80 bg-brand-50/10'
                      : isSelected
                      ? 'border-brand-500 dark:border-brand-500 bg-brand-500/5 shadow-md shadow-brand-500/5'
                      : 'border-slate-100 dark:border-slate-850 hover:bg-slate-50 dark:hover:bg-slate-900/40'
                  }`}
                >
                  {/* Day Number */}
                  <span className={`text-xs font-bold font-sans rounded-md px-1.5 py-0.5 ${
                    isToday
                      ? 'bg-brand-500 text-white shadow-sm shadow-brand-500/20'
                      : isSelected
                      ? 'text-brand-500 dark:text-brand-400'
                      : ''
                  }`}>
                    {cell.day}
                  </span>

                  {/* Task Indicators */}
                  {dayTasks.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2">
                      {pendingCount > 0 && (
                        <span className="w-2 h-2 rounded-full bg-amber-500" title={`${pendingCount} pending`} />
                      )}
                      {completedCount > 0 && (
                        <span className="w-2 h-2 rounded-full bg-emerald-500" title={`${completedCount} completed`} />
                      )}
                    </div>
                  )}

                  {/* Micro label for screen reader or hover */}
                  {dayTasks.length > 0 && (
                    <span className="sr-only">{dayTasks.length} tasks</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Date Detail View (Right Column) */}
        <div className="glass-panel p-6 rounded-2xl border border-white/20 dark:border-slate-800/50 flex flex-col h-full justify-between">
          <div>
            <div className="border-b border-slate-100 dark:border-slate-800/50 pb-4 mb-6">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Schedule Details
              </span>
              <h3 className="text-lg font-bold text-slate-800 dark:text-white mt-0.5 font-sans">
                {new Date(selectedDate).toLocaleDateString('en-US', {
                  weekday: 'short',
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric'
                })}
              </h3>
            </div>

            {selectedDateTasks.length > 0 ? (
              <div className="space-y-4 max-h-[400px] overflow-y-auto pr-1">
                {selectedDateTasks.map((task) => {
                  let priorityBorder = 'border-l-4 border-l-blue-500';
                  if (task.priority === 'high') {
                    priorityBorder = 'border-l-4 border-l-rose-500';
                  } else if (task.priority === 'medium') {
                    priorityBorder = 'border-l-4 border-l-amber-500';
                  }

                  return (
                    <div 
                      key={task.id}
                      className={`p-4 rounded-xl border border-slate-100 dark:border-slate-800/50 bg-slate-50/50 dark:bg-slate-950/20 flex gap-3 items-start ${priorityBorder} hover:border-brand-200 transition-all`}
                    >
                      <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => toggleComplete(task.id)}
                        className="mt-1 w-4.5 h-4.5 rounded text-brand-600 border-slate-300 cursor-pointer"
                      />
                      <div className="flex-1 min-w-0 font-sans text-left">
                        <h4 className={`text-sm font-bold text-slate-800 dark:text-slate-200 truncate ${
                          task.completed ? 'line-through text-slate-400 dark:text-slate-550' : ''
                        }`}>
                          {task.title}
                        </h4>
                        <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5 uppercase font-bold">
                          {task.category}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-center font-sans">
                <div className="p-4 bg-slate-100 dark:bg-slate-900 rounded-full text-slate-400 dark:text-slate-650 mb-4">
                  <FiInbox className="w-8 h-8" />
                </div>
                <h4 className="text-md font-bold text-slate-700 dark:text-slate-300">
                  No Tasks Today
                </h4>
                <p className="text-xs text-slate-400 mt-1 max-w-[200px]">
                  There are no scheduled tasks or deadlines due on this day.
                </p>
              </div>
            )}
          </div>

          <div className="mt-8 pt-4 border-t border-slate-100 dark:border-slate-800/50 font-sans text-xs">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-slate-50 dark:bg-slate-900/40 rounded-xl border border-slate-100 dark:border-slate-800/20 text-left">
                <span className="text-[10px] font-bold text-slate-400 block uppercase">Pending Tasks</span>
                <span className="text-2xl font-bold text-slate-800 dark:text-white">
                  {selectedDateTasks.filter(t => !t.completed).length}
                </span>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-slate-900/40 rounded-xl border border-slate-100 dark:border-slate-800/20 text-left">
                <span className="text-[10px] font-bold text-slate-400 block uppercase">Completed</span>
                <span className="text-2xl font-bold text-emerald-500">
                  {selectedDateTasks.filter(t => t.completed).length}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <TaskModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
