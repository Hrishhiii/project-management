import { Task } from "./task.model";

export interface Project {
  id: number;
  name: string;
  description: string;
  status: 'Active' | 'On Hold' | 'Completed';
  priority: 'Low' | 'Medium' | 'High';
  tasks: Task[];
}
