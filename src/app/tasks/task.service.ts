import { Injectable, signal } from '@angular/core';
import { Task, TaskDraft } from './task.model';
import { SEED_TASKS } from './task.seed';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private static readonly STORAGE_KEY = 'my-tasks';
  private URGENCY_KEY = 'my-urgencies';

  private readonly tasksState = signal<Task[]>(this.loadInitialTasks());
  readonly tasks = this.tasksState.asReadonly();

  addTask(task): Task {
    const nextId = Math.max(0, ...this.tasksState().map(current => current.id)) + 1;
    const createdTask: Task = { ...task, id: nextId };
    this.tasksState.update(list => [...list, createdTask]);
    this.saveTasks();
    return createdTask;
  }

  updateTask(id, task): void {
    this.tasksState.update(list => list.map(current => (current.id === id ? { ...task, id } : current)));
    this.saveTasks();
  }

  deleteTask(id): void {
    this.tasksState.update(list => list.filter(task => task.id !== id));
    this.saveTasks();
  }

  private loadInitialTasks(): Task[] {
    try {
      const storedTasks = globalThis.localStorage?.getItem(TaskService.STORAGE_KEY);
      if (!storedTasks) {
        return [...SEED_TASKS];
      }
      const parsed = JSON.parse(storedTasks);
      if (!Array.isArray(parsed)) {
        return [...SEED_TASKS];
      }
      return parsed as Task[];
    } catch {
      return [...SEED_TASKS];
    }
  }

  private async saveTasks() {
    try {
      globalThis.localStorage?.setItem(TaskService.STORAGE_KEY, JSON.stringify(this.tasksState()));
    } catch {
      // Ignore persistence errors and keep in-memory state.
    }
    // Saving takes 200ms. Do not remove, this simulates a server.
    await new Promise(resolve => setTimeout(resolve, 200));
  }
}
