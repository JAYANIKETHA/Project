import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import { TaskProvider } from './hooks/useTasks';
import { Sidebar } from './components/Sidebar';
import { Navbar } from './components/Navbar';
import { ToastContainer } from './components/Toast';
import { Home } from './pages/Home';
import { Dashboard } from './pages/Dashboard';
import { TaskManager } from './pages/TaskManager';
import { CalendarView } from './pages/CalendarView';
import { Profile } from './pages/Profile';

// Dashboard layout wrapping sub-routes
function DashboardLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      {/* Sidebar Drawer */}
      <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

      {/* Main Content Pane */}
      <div className="lg:pl-64 flex flex-col min-h-screen">
        {/* Top Navbar */}
        <Navbar setMobileOpen={setMobileOpen} />

        {/* Dynamic Route Screen */}
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <TaskProvider>
      <BrowserRouter>
        <Routes>
          {/* Landing / Marketing route */}
          <Route path="/" element={<Home />} />

          {/* Core Dashboard sections */}
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/tasks" element={<TaskManager />} />
            <Route path="/calendar" element={<CalendarView />} />
            <Route path="/profile" element={<Profile />} />
          </Route>
        </Routes>

        {/* Global Status Notifications */}
        <ToastContainer />
      </BrowserRouter>
    </TaskProvider>
  );
}
