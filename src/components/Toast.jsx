import React from 'react';
import { useTasks } from '../hooks/useTasks';
import { FiCheckCircle, FiAlertTriangle, FiInfo, FiX } from 'react-icons/fi';

export function ToastContainer() {
  const { toasts, removeToast } = useTasks();

  return (
    <div className="fixed top-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => {
        let bgColor = 'bg-emerald-500/90 border-emerald-400/30 text-white';
        let Icon = FiCheckCircle;

        if (toast.type === 'error') {
          bgColor = 'bg-rose-500/90 border-rose-400/30 text-white';
          Icon = FiAlertTriangle;
        } else if (toast.type === 'info') {
          bgColor = 'bg-blue-500/90 border-blue-400/30 text-white';
          Icon = FiInfo;
        }

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center justify-between p-4 rounded-xl border backdrop-blur-md shadow-lg ${bgColor} animate-slide-in-right transition-all duration-300`}
          >
            <div className="flex items-center gap-3">
              <Icon className="w-5 h-5 flex-shrink-0" />
              <p className="text-sm font-medium font-sans">{toast.message}</p>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="ml-4 p-1 rounded-lg hover:bg-white/20 transition-colors text-white/80 hover:text-white"
            >
              <FiX className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
