import React, { useState, useMemo } from 'react';
import { useTasks } from '../hooks/useTasks';
import { TaskModal } from '../components/TaskModal';
import { ConfirmModal } from '../components/ConfirmModal';
import { 
  FiSearch, 
  FiChevronDown, 
  FiCalendar, 
  FiEdit, 
  FiTrash2, 
  FiPlus, 
  FiInfo,
  FiPlay,
  FiArrowLeft,
  FiCheck,
  FiRotateCcw
} from 'react-icons/fi';

export function TaskManager() {
  const { tasks, deleteTask, toggleComplete, updateTaskStatus } = useTasks();
  const [viewMode, setViewMode] = useState('kanban'); // grid or kanban
  const [draggedTaskId, setDraggedTaskId] = useState(null);
  const [hoveredColumn, setHoveredColumn] = useState(null);

  // Search & Filter & Sort States
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all'); // all, pending, completed
  const [priorityFilter, setPriorityFilter] = useState('all'); // all, high, medium, low
  const [sortBy, setSortBy] = useState('date-asc'); // date-asc, date-desc, priority-desc, priority-asc
  
  // Modals States
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState(null);
  
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [taskIdToDelete, setTaskIdToDelete] = useState(null);

  // Filtered & Sorted Tasks
  const processedTasks = useMemo(() => {
    let result = [...tasks];

    // 1. Apply Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          (t.description && t.description.toLowerCase().includes(q)) ||
          t.category.toLowerCase().includes(q)
      );
    }

    // 2. Apply Status Filter
    if (statusFilter === 'completed') {
      result = result.filter((t) => t.completed);
    } else if (statusFilter === 'pending') {
      result = result.filter((t) => !t.completed);
    }

    // 3. Apply Priority Filter
    if (priorityFilter !== 'all') {
      result = result.filter((t) => t.priority === priorityFilter);
    }

    // 4. Apply Sorting
    result.sort((a, b) => {
      if (sortBy.startsWith('date')) {
        const dateA = new Date(a.dueDate);
        const dateB = new Date(b.dueDate);
        return sortBy === 'date-asc' ? dateA - dateB : dateB - dateA;
      }
      
      if (sortBy.startsWith('priority')) {
        const weight = { high: 3, medium: 2, low: 1 };
        const weightA = weight[a.priority] || 0;
        const weightB = weight[b.priority] || 0;
        return sortBy === 'priority-desc' ? weightB - weightA : weightA - weightB;
      }

      return 0;
    });

    return result;
  }, [tasks, searchQuery, statusFilter, priorityFilter, sortBy]);

  // Open Edit Modal
  const handleEditClick = (task) => {
    setTaskToEdit(task);
    setIsTaskModalOpen(true);
  };

  // Open Create Modal
  const handleCreateClick = () => {
    setTaskToEdit(null);
    setIsTaskModalOpen(true);
  };

  // Open Delete Confirmation
  const handleDeleteClick = (id) => {
    setTaskIdToDelete(id);
    setIsConfirmOpen(true);
  };

  // Confirm Delete
  const handleConfirmDelete = () => {
    if (taskIdToDelete) {
      deleteTask(taskIdToDelete);
      setTaskIdToDelete(null);
    }
  };

  // Helper to filter tasks for each Kanban column
  const getColumnTasks = (colId) => {
    return processedTasks.filter((t) => {
      const status = t.status || (t.completed ? 'completed' : 'todo');
      return status === colId;
    });
  };

  const columns = [
    { id: 'todo', title: 'To Do', accent: 'bg-blue-500 border-blue-500 text-blue-500 bg-blue-500/5' },
    { id: 'in-progress', title: 'In Progress', accent: 'bg-amber-500 border-amber-500 text-amber-500 bg-amber-500/5' },
    { id: 'completed', title: 'Completed', accent: 'bg-emerald-500 border-emerald-500 text-emerald-500 bg-emerald-500/5' },
  ];

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto animate-fade-in">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800/50 pb-5">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-800 dark:text-white">
            Task Workbench
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1 font-sans">
            Add items, track statuses, and organize with drag-and-drop mechanics.
          </p>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex bg-slate-100 dark:bg-slate-900/80 p-1 rounded-xl border border-slate-200/60 dark:border-slate-800/60 font-sans shadow-inner font-semibold">
            <button
              onClick={() => setViewMode('kanban')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                viewMode === 'kanban'
                  ? 'bg-white dark:bg-slate-800 text-brand-600 dark:text-brand-400 shadow-md shadow-slate-100/5'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              Kanban Board
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-white dark:bg-slate-800 text-brand-600 dark:text-brand-400 shadow-md shadow-slate-100/5'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              Grid View
            </button>
          </div>
          <button
            onClick={handleCreateClick}
            className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-700 hover:to-indigo-700 text-white font-bold shadow-lg shadow-brand-500/10 hover:shadow-brand-500/20 transition-all cursor-pointer"
          >
            <FiPlus className="w-5 h-5" />
            Create Task
          </button>
        </div>
      </div>
      <div className="glass-panel p-4 rounded-2xl grid grid-cols-1 lg:grid-cols-4 gap-4 items-center">
        <div className="relative lg:col-span-2">
          <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search tasks, descriptions or categories..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 text-slate-955 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/50 transition-all font-sans text-sm"
          />
        </div>
        <div className="relative">
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="w-full pl-4 pr-10 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 text-slate-705 dark:text-slate-300 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/50 transition-all appearance-none cursor-pointer"
          >
            <option value="all">Priority: All</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
          <FiChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
        </div>
        <div className="relative">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full pl-4 pr-10 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 text-slate-705 dark:text-slate-300 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/50 transition-all appearance-none cursor-pointer"
          >
            <option value="date-asc">Due Date: Oldest First</option>
            <option value="date-desc">Due Date: Newest First</option>
            <option value="priority-desc">Priority: High to Low</option>
            <option value="priority-asc">Priority: Low to High</option>
          </select>
          <FiChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
        </div>
      </div>
      {viewMode === 'grid' && (
        <div className="flex gap-2 border-b border-slate-100 dark:border-slate-900/60 pb-1">
          {['all', 'pending', 'completed'].map((tab) => (
            <button
              key={tab}
              onClick={() => setStatusFilter(tab)}
              className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all capitalize ${
                statusFilter === tab
                  ? 'bg-brand-500/10 text-brand-600 dark:bg-brand-500/20 dark:text-brand-400'
                  : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900/60'
              }`}
            >
              {tab} Tasks
            </button>
          ))}
        </div>
      )}
      {processedTasks.length > 0 ? (
        viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 font-sans text-left">
            {processedTasks.map((task) => {
              let priorityBadge = 'bg-blue-100 text-blue-800 dark:bg-blue-950/40 dark:text-blue-400';
              if (task.priority === 'high') {
                priorityBadge = 'bg-rose-100 text-rose-800 dark:bg-rose-950/40 dark:text-rose-400';
              } else if (task.priority === 'medium') {
                priorityBadge = 'bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-400';
              }
              return (
                <div key={task.id} className={`glass-panel-interactive p-6 rounded-2xl flex flex-col justify-between border ${task.completed ? 'border-emerald-500/20 bg-emerald-500/[0.01]' : 'border-white/20 dark:border-slate-800/50'}`}>
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <input type="checkbox" checked={task.completed} onChange={() => toggleComplete(task.id)} className="mt-1 w-5 h-5 rounded border-slate-300 text-brand-600 focus:ring-brand-500 cursor-pointer" />
                      <div className="flex-1 min-w-0">
                        <h3 className={`text-base font-bold text-slate-800 dark:text-white truncate ${task.completed ? 'line-through text-slate-400 dark:text-slate-500' : ''}`}>{task.title}</h3>
                        <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wide">{task.category}</span>
                      </div>
                      <span className={`px-2.5 py-0.5 rounded-lg text-xs font-bold capitalize ${priorityBadge}`}>{task.priority}</span>
                    </div>
                    <p className={`text-xs text-slate-500 dark:text-slate-405 leading-relaxed mb-6 line-clamp-3 ${task.completed ? 'opacity-50' : ''}`}>{task.description || 'No description provided.'}</p>
                  </div>
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800/40 flex justify-between items-center text-xs">
                    <div className="flex items-center gap-1.5 text-slate-400 dark:text-slate-500">
                      <FiCalendar className="w-4 h-4" />
                      <span className="font-semibold">{task.dueDate}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button onClick={() => handleEditClick(task)} className="p-2 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-655 dark:text-slate-400 hover:text-brand-505 dark:hover:text-brand-400 hover:border-brand-200 transition-colors cursor-pointer" title="Edit Task"><FiEdit className="w-3.5 h-3.5" /></button>
                      <button onClick={() => handleDeleteClick(task.id)} className="p-2 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-655 dark:text-slate-400 hover:text-rose-505 dark:hover:text-rose-400 hover:border-rose-200 transition-colors cursor-pointer" title="Delete Task"><FiTrash2 className="w-3.5 h-3.5" /></button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start font-sans text-left">
            {columns.map((column) => {
              const columnTasks = getColumnTasks(column.id);
              const isHovered = hoveredColumn === column.id;
              return (
                <div key={column.id} className="flex flex-col h-full animate-slide-up">
                  <div className="flex items-center justify-between mb-4 px-2">
                    <div className="flex items-center gap-2">
                      <span className={`w-3 h-3 rounded-full ${column.accent.split(' ')[0]}`} />
                      <h3 className="text-md font-bold text-slate-800 dark:text-white">
                        {column.title}
                      </h3>
                    </div>
                    <span className="bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 text-xs font-bold px-2 py-0.5 rounded-lg shadow-sm">
                      {columnTasks.length}
                    </span>
                  </div>

                  {/* Column Drop Area */}
                  <div
                    onDragOver={(e) => e.preventDefault()}
                    onDragEnter={(e) => {
                      e.preventDefault();
                      setHoveredColumn(column.id);
                    }}
                    onDragLeave={() => setHoveredColumn(null)}
                    onDrop={(e) => {
                      e.preventDefault();
                      const taskId = e.dataTransfer.getData('text/plain') || draggedTaskId;
                      if (taskId) {
                        updateTaskStatus(taskId, column.id);
                      }
                      setHoveredColumn(null);
                    }}
                    className={`min-h-[480px] rounded-2xl p-4 transition-all duration-300 flex flex-col gap-4 border-2 border-dashed ${
                      isHovered
                        ? 'border-brand-500/70 bg-brand-500/[0.03] dark:bg-brand-500/[0.08] shadow-inner scale-[1.01]'
                        : 'border-slate-200/80 dark:border-slate-800/40 bg-slate-50/20 dark:bg-slate-950/20'
                    }`}
                  >
                    {columnTasks.map((task) => {
                      let priorityBadge = 'bg-blue-100 text-blue-800 dark:bg-blue-950/40 dark:text-blue-400';
                      if (task.priority === 'high') {
                        priorityBadge = 'bg-rose-100 text-rose-800 dark:bg-rose-950/40 dark:text-rose-400';
                      } else if (task.priority === 'medium') {
                        priorityBadge = 'bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-400';
                      }

                      return (
                        <div
                          key={task.id}
                          draggable="true"
                          onDragStart={(e) => {
                            setDraggedTaskId(task.id);
                            e.dataTransfer.setData('text/plain', task.id);
                          }}
                          onDragEnd={() => setDraggedTaskId(null)}
                          className={`glass-panel p-4 rounded-xl flex flex-col justify-between border cursor-grab active:cursor-grabbing transition-all duration-200 hover:shadow-md ${
                            task.completed
                              ? 'border-emerald-500/20 bg-emerald-500/[0.01]'
                              : 'border-white/10 dark:border-slate-800/40'
                          } ${draggedTaskId === task.id ? 'opacity-40 scale-[0.98]' : ''}`}
                        >
                          <div>
                            {/* Card Category / Priority Header */}
                            <div className="flex items-center justify-between gap-2 mb-2.5">
                              <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wide truncate">
                                {task.category}
                              </span>
                              <span className={`px-2 py-0.5 rounded-lg text-[9px] font-bold capitalize ${priorityBadge}`}>
                                {task.priority}
                              </span>
                            </div>

                            {/* Card Title */}
                            <h4 className={`text-sm font-bold text-slate-800 dark:text-white mb-2 leading-snug line-clamp-2 ${
                              task.completed ? 'line-through text-slate-400 dark:text-slate-500' : ''
                            }`}>
                              {task.title}
                            </h4>

                            {/* Card Description */}
                            {task.description && (
                              <p className={`text-xs text-slate-500 dark:text-slate-400 mb-4 line-clamp-2 leading-relaxed ${
                                task.completed ? 'opacity-50' : ''
                              }`}>
                                {task.description}
                              </p>
                            )}
                          </div>

                          {/* Card Footer Info & Quick Status Movement Actions */}
                          <div className="pt-3 border-t border-slate-100 dark:border-slate-800/30 flex justify-between items-center text-xs">
                            <div className="flex items-center gap-1 text-slate-400 dark:text-slate-500 scale-95 origin-left">
                              <FiCalendar className="w-3.5 h-3.5" />
                              <span className="font-semibold">{task.dueDate}</span>
                            </div>

                            <div className="flex items-center gap-1">
                              {/* Quick Complete Switch */}
                              {task.status !== 'completed' && (
                                <input
                                  type="checkbox"
                                  checked={task.completed}
                                  onChange={() => toggleComplete(task.id)}
                                  className="w-4 h-4 rounded border-slate-300 text-brand-650 focus:ring-brand-500 cursor-pointer mr-1.5"
                                  title="Complete Task"
                                />
                              )}

                              {/* Kanban column control flow buttons (keyboard/mobile friendly) */}
                              {task.status === 'todo' && (
                                <button
                                  onClick={() => updateTaskStatus(task.id, 'in-progress')}
                                  className="p-1 rounded bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:text-amber-500 dark:hover:text-amber-400 transition-colors cursor-pointer"
                                  title="Start Task"
                                >
                                  <FiPlay className="w-3 h-3" />
                                </button>
                              )}
                              {task.status === 'in-progress' && (
                                <>
                                  <button
                                    onClick={() => updateTaskStatus(task.id, 'todo')}
                                    className="p-1 rounded bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:text-blue-500 dark:hover:text-blue-400 transition-colors cursor-pointer"
                                    title="Move back to To Do"
                                  >
                                    <FiArrowLeft className="w-3 h-3" />
                                  </button>
                                  <button
                                    onClick={() => updateTaskStatus(task.id, 'completed')}
                                    className="p-1 rounded bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors cursor-pointer"
                                    title="Mark Completed"
                                  >
                                    <FiCheck className="w-3 h-3" />
                                  </button>
                                </>
                              )}
                              {task.status === 'completed' && (
                                <button
                                  onClick={() => updateTaskStatus(task.id, 'in-progress')}
                                  className="p-1 rounded bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:text-amber-500 dark:hover:text-amber-400 transition-colors cursor-pointer"
                                  title="Reopen Task"
                                >
                                  <FiRotateCcw className="w-3 h-3" />
                                </button>
                              )}

                              <span className="w-px h-3 bg-slate-200 dark:bg-slate-800 mx-1" />

                              {/* Edit & Delete Actions */}
                              <button
                                onClick={() => handleEditClick(task)}
                                className="p-1 rounded bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:text-brand-500 dark:hover:text-brand-400 transition-colors cursor-pointer"
                                title="Edit"
                              >
                                <FiEdit className="w-3 h-3" />
                              </button>
                              <button
                                onClick={() => handleDeleteClick(task.id)}
                                className="p-1 rounded bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:text-rose-500 dark:hover:text-rose-400 transition-colors cursor-pointer"
                                title="Delete"
                              >
                                <FiTrash2 className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}

                    {columnTasks.length === 0 && (
                      <div className="flex-1 flex flex-col items-center justify-center border-2 border-dashed border-slate-200 dark:border-slate-800/40 rounded-xl p-8 text-center min-h-[160px] bg-slate-50/[0.02]">
                        <span className="text-xs text-slate-400 dark:text-slate-550 font-semibold">No tasks</span>
                        <p className="text-[10px] text-slate-400/80 dark:text-slate-600 mt-1 max-w-[130px] leading-relaxed">
                          Drag elements here or create a new workbench task.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )
      ) : (
        /* Empty State Illustration */
        <div className="glass-panel p-16 rounded-2xl border border-white/20 dark:border-slate-800/40 flex flex-col items-center justify-center text-center max-w-lg mx-auto">
          <div className="w-16 h-16 rounded-2xl bg-brand-500/10 dark:bg-brand-500/5 text-brand-500 flex items-center justify-center mb-6">
            <FiInfo className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-slate-800 dark:text-white">
            No Tasks Found
          </h3>
          <p className="text-sm text-slate-400 mt-2 leading-relaxed">
            We couldn't find any tasks matching the active search parameters or filter scopes. Clear your inputs or create a new task.
          </p>
          <button
            onClick={handleCreateClick}
            className="mt-6 flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-700 hover:to-indigo-700 text-white font-bold transition-all shadow-md shadow-brand-500/10 cursor-pointer"
          >
            <FiPlus />
            Create Task
          </button>
        </div>
      )}

      {/* Task Modal (Add/Edit) */}
      <TaskModal
        isOpen={isTaskModalOpen}
        onClose={() => setIsTaskModalOpen(false)}
        taskToEdit={taskToEdit}
      />

      {/* Confirmation Modal */}
      <ConfirmModal
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Delete Task"
        message="Are you sure you want to delete this task? This action is permanent and cannot be undone."
      />
    </div>
  );
}
