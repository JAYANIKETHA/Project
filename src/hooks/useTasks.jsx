import React, { createContext, useContext, useEffect, useState } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { initialTasks, initialProfile } from '../data/initialData';

const TaskContext = createContext();

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useLocalStorage('taskflow_tasks', initialTasks);
  const [profile, setProfile] = useLocalStorage('taskflow_profile', initialProfile);
  const [theme, setTheme] = useLocalStorage('taskflow_theme', 'dark');
  const [toasts, setToasts] = useState([]);

  // Apply theme to HTML tag
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Toast notifier helper
  const showToast = (message, type = 'success') => {
    const id = Date.now() + Math.random().toString(36).substr(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    
    // Auto-remove toast after 3 seconds
    setTimeout(() => {
      removeToast(id);
    }, 3000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    showToast(`Switched to ${newTheme === 'dark' ? 'Dark' : 'Light'} Mode`, 'info');
  };

  const addTask = (taskData) => {
    const status = taskData.status || 'todo';
    const newTask = {
      id: `task-${Date.now()}`,
      createdAt: new Date().toISOString(),
      completed: status === 'completed',
      status: status,
      ...taskData,
    };
    setTasks((prev) => [newTask, ...prev]);
    showToast('Task added successfully!', 'success');
  };

  const editTask = (updatedTask) => {
    const status = updatedTask.status || (updatedTask.completed ? 'completed' : 'todo');
    const completed = status === 'completed';
    setTasks((prev) =>
      prev.map((t) =>
        t.id === updatedTask.id
          ? { ...t, ...updatedTask, status, completed }
          : t
      )
    );
    showToast('Task updated successfully!', 'success');
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    showToast('Task deleted successfully!', 'error');
  };

  const toggleComplete = (id) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id === id) {
          const completedState = !t.completed;
          const statusState = completedState ? 'completed' : 'todo';
          showToast(
            completedState ? 'Task marked as completed!' : 'Task marked as pending.',
            completedState ? 'success' : 'info'
          );
          return { ...t, completed: completedState, status: statusState };
        }
        return t;
      })
    );
  };

  const updateTaskStatus = (id, newStatus) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id === id) {
          const completedState = newStatus === 'completed';
          let statusText = 'To Do';
          if (newStatus === 'in-progress') statusText = 'In Progress';
          if (newStatus === 'completed') statusText = 'Completed';
          showToast(`Task moved to ${statusText}`, 'info');
          return { ...t, status: newStatus, completed: completedState };
        }
        return t;
      })
    );
  };

  const updateProfile = (updatedProfile) => {
    setProfile(updatedProfile);
    showToast('Profile updated successfully!', 'success');
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        profile,
        theme,
        toasts,
        toggleTheme,
        addTask,
        editTask,
        deleteTask,
        toggleComplete,
        updateTaskStatus,
        updateProfile,
        showToast,
        removeToast,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
}
