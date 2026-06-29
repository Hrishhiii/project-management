import { Project } from './app/models/project.model';

export const PROJECTS: Project[] = [
  {
    id: 1,
    name: 'E-commerce Redesign',
    description: 'Redesign the product listing and checkout flow.',
    status: 'Active',
    priority: 'High',
    tasks: [
      { id: 1, title: 'Design wireframes', status: 'todo', priority: 'High' },
      { id: 2, title: 'Build product card', status: 'inprogress', priority: 'High' },
      { id: 3, title: 'Checkout flow', status: 'inprogress', priority: 'Medium' },
      { id: 4, title: 'Init project', status: 'done', priority: 'Low' },
    ]
  },
  {
    id: 2,
    name: 'Mobile App v2',
    description: 'Build new onboarding screens and push notifications.',
    status: 'Active',
    priority: 'Medium',
    tasks: [
      { id: 1, title: 'Onboarding screen 1', status: 'todo', priority: 'Medium' },
      { id: 2, title: 'Push notification setup', status: 'todo', priority: 'High' },
      { id: 3, title: 'User profile screen', status: 'inprogress', priority: 'Medium' },
      { id: 4, title: 'Design system setup', status: 'done', priority: 'Low' },
    ]
  },
  {
    id: 3,
    name: 'Internal Dashboard',
    description: 'Analytics dashboard for the ops team.',
    status: 'On Hold',
    priority: 'Low',
    tasks: [
      { id: 1, title: 'Define KPIs', status: 'todo', priority: 'Low' },
      { id: 2, title: 'Chart components', status: 'todo', priority: 'Medium' },
      { id: 3, title: 'Data model design', status: 'done', priority: 'Low' },
    ]
  }
];
