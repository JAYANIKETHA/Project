export const initialTasks = [
  {
    id: 'task-1',
    title: 'Design Dashboard UI mockup',
    description: 'Create a high-fidelity glassmorphism mockup for the main landing page and task dashboard views in Figma.',
    category: 'Design',
    dueDate: '2026-07-07',
    priority: 'high',
    completed: true,
    status: 'completed',
    createdAt: '2026-07-05T10:00:00.000Z'
  },
  {
    id: 'task-2',
    title: 'Implement LocalStorage State',
    description: 'Set up custom React hooks to persist app state, tasks, and user profiles in browser localStorage.',
    category: 'Development',
    dueDate: '2026-07-08',
    priority: 'medium',
    completed: false,
    status: 'todo',
    createdAt: '2026-07-06T09:30:00.000Z'
  },
  {
    id: 'task-3',
    title: 'Conduct User Research Interviews',
    description: 'Meet with stakeholders to gather requirements regarding features, profile stats, and calendar interface.',
    category: 'Research',
    dueDate: '2026-07-06',
    priority: 'high',
    completed: false,
    status: 'in-progress',
    createdAt: '2026-07-04T08:00:00.000Z'
  },
  {
    id: 'task-4',
    title: 'Optimize CSS Build & Assets',
    description: 'Configure PostCSS and clean up unused rules to guarantee fast page loads and smooth responsive transitions.',
    category: 'Optimization',
    dueDate: '2026-07-12',
    priority: 'low',
    completed: false,
    status: 'todo',
    createdAt: '2026-07-06T11:00:00.000Z'
  },
  {
    id: 'task-5',
    title: 'Write Verification & QA Scenarios',
    description: 'Define automated build tests and list manually testable user journeys for routes, theme switches, and CRUD forms.',
    category: 'QA',
    dueDate: '2026-07-10',
    priority: 'medium',
    completed: true,
    status: 'completed',
    createdAt: '2026-07-05T14:30:00.000Z'
  }
];

export const initialProfile = {
  name: 'Jaya Niketha',
  title: 'Lead Frontend Engineer',
  email: 'niketha@taskflow.dev',
  bio: 'Passionate about building highly interactive, responsive, and visually stunning web interfaces with React and Tailwind CSS.',
  avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=256&h=256&q=80',
  dailyGoal: 3,
};
