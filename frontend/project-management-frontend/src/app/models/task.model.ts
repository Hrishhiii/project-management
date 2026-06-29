export interface Task {
  id: number;
  title: string;
  status: 'todo' | 'inprogress' | 'done';
  priority: 'Low' | 'Medium' | 'High';
}