import { signal } from '@angular/core';
import { Task, TaskDraft } from './task.model';
import { SEED_TASKS } from './task.seed';
import { TaskService } from './task.service';

export function createTaskServiceMock(initialTasks: Task[] = SEED_TASKS): TaskService {
  const tasksState = signal<Task[]>([...initialTasks]);

  return {
    tasks: tasksState.asReadonly(),
    addTask: (task: TaskDraft) => {
      const nextId = Math.max(0, ...tasksState().map(current => current.id)) + 1;
      const createdTask: Task = { ...task, id: nextId };
      tasksState.update(list => [...list, createdTask]);
      return createdTask;
    },
    updateTask: (id: number, task: TaskDraft) => {
      tasksState.update(list => list.map(current => (current.id === id ? { ...task, id } : current)));
    },
    deleteTask: (id: number) => {
      tasksState.update(list => list.filter(task => task.id !== id));
    },
  } as TaskService;
}

