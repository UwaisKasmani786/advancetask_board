export type TaskStatus = 'todo' | 'doing' | 'done';

export type TaskPriority = 'low' | 'medium' | 'high';

export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: TaskPriority;
  dueDate?: string;
  tags: string[];
  status: TaskStatus;
  createdAt: string;
}

export type ActivityAction = 'created' | 'edited' | 'moved' | 'deleted';

export interface ActivityLog {
  id: string;
  action: ActivityAction;
  taskTitle: string;
  timestamp: string;
  details?: string;
}
