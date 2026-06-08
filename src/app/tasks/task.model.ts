export type TaskStatus = 'open' | 'done';
export type TaskPriority = 'low' | 'medium' | 'high';
export type TaskFilter = 'all' | 'open' | 'done';

export interface Task {
  id: number;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  /** Estimated effort in hours */
  timeEstimate: number;
}

export type TaskDraft = Omit<Task, 'id'>;
