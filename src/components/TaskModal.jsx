import React, { useState, useEffect } from 'react';
import { useTasks } from '../hooks/useTasks';
import { FiX, FiPlus, FiEdit2 } from 'react-icons/fi';

export function TaskModal({ isOpen, onClose, taskToEdit }) {
  const { addTask, editTask } = useTasks();
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Work',
    dueDate: '',
    priority: 'medium',
    status: 'todo',
  });

  const [errors, setErrors] = useState({});

  // Reset form when taskToEdit changes or modal opens/closes
  useEffect(() => {
    if (taskToEdit) {
      setFormData({
        title: taskToEdit.title || '',
        description: taskToEdit.description || '',
        category: taskToEdit.category || 'Work',
        dueDate: taskToEdit.dueDate || '',
        priority: taskToEdit.priority || 'medium',
        status: taskToEdit.status || (taskToEdit.completed ? 'completed' : 'todo'),
      });
    } else {
      setFormData({
        title: '',
        description: '',
        category: 'Work',
        dueDate: new Date().toISOString().split('T')[0],
        priority: 'medium',
        status: 'todo',
      });
    }
    setErrors({});
  }, [taskToEdit, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Simple Validation
    const newErrors = {};
    if (!formData.title.trim()) {
      newErrors.title = 'Task title is required';
    }
    if (!formData.dueDate) {
      newErrors.dueDate = 'Due date is required';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    if (taskToEdit) {
      editTask({ ...taskToEdit, ...formData });
    } else {
      addTask(formData);
    }
    onClose();
  };

  const categories = ['Work', 'Personal', 'Design', 'Development', 'Research', 'Marketing', 'QA', 'Health', 'Other'];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm cursor-pointer"
        onClick={onClose}
      />
      
      {/* Modal Container */}
      <div className="relative glass-panel w-full max-w-lg rounded-2xl p-6 shadow-2xl animate-slide-up bg-white/95 dark:bg-slate-900/95 border border-white/20 dark:border-slate-800/60 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-2">
            {taskToEdit ? (
              <FiEdit2 className="w-5 h-5 text-brand-500" />
            ) : (
              <FiPlus className="w-5 h-5 text-brand-500" />
            )}
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
              {taskToEdit ? 'Edit Task' : 'Create Task'}
            </h2>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
          >
            <FiX className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 font-sans text-left">
          {/* Title */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Title *
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g. Code authentication logic"
              className={`w-full px-4 py-2.5 rounded-xl border bg-slate-50/50 dark:bg-slate-950/40 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500/50 transition-all ${
                errors.title ? 'border-rose-500' : 'border-slate-200 dark:border-slate-800'
              }`}
            />
            {errors.title && (
              <p className="mt-1 text-xs text-rose-500">{errors.title}</p>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe the task and any useful resources..."
              rows={3}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500/50 transition-all resize-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Category */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Category
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500/50 transition-all"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat} className="dark:bg-slate-900">
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Priority */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Priority
              </label>
              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500/50 transition-all"
              >
                <option value="low" className="dark:bg-slate-900">Low</option>
                <option value="medium" className="dark:bg-slate-900">Medium</option>
                <option value="high" className="dark:bg-slate-900">High</option>
              </select>
            </div>

            {/* Status */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Status
              </label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500/50 transition-all"
              >
                <option value="todo" className="dark:bg-slate-900">To Do</option>
                <option value="in-progress" className="dark:bg-slate-900">In Progress</option>
                <option value="completed" className="dark:bg-slate-900">Completed</option>
              </select>
            </div>

            {/* Due Date */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Due Date *
              </label>
              <input
                type="date"
                name="dueDate"
                value={formData.dueDate}
                onChange={handleChange}
                className={`w-full px-4 py-2.5 rounded-xl border bg-slate-50/50 dark:bg-slate-950/40 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500/50 transition-all ${
                  errors.dueDate ? 'border-rose-500' : 'border-slate-200 dark:border-slate-800'
                }`}
              />
              {errors.dueDate && (
                <p className="mt-1 text-xs text-rose-500">{errors.dueDate}</p>
              )}
            </div>
          </div>

          {/* Buttons */}
          <div className="mt-6 flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-semibold rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 text-sm font-semibold rounded-xl text-white bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-700 hover:to-indigo-700 transition-all shadow-md shadow-brand-500/10 hover:shadow-lg hover:shadow-brand-500/20"
            >
              {taskToEdit ? 'Save Changes' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
