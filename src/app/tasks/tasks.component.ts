import { Component, computed, inject, signal, OnInit } from '@angular/core';
import { Task, TaskDraft, TaskFilter } from './task.model';
import { TaskFilterComponent } from './task-filter/task-filter.component';
import { TaskListComponent } from './task-list/task-list.component';
import { TaskFormComponent, TaskFormData } from './task-form/task-form.component';
import { DeleteConfirmDialogComponent } from './task-delete/delete-confirm-dialog.component';
import { TaskService } from './task.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tasks',
  imports: [TaskFilterComponent, TaskListComponent, TaskFormComponent, DeleteConfirmDialogComponent],
  template: `
    <div class="tasks-page">
      <header class="tasks-header">
        <h1>My Tasks</h1>
        <button class="btn btn-primary" (click)="onAddTask()">+ Add Task</button>
      </header>

      <p class="tasks-summary">Total estimate: {{ totalEstimate() }}h</p>

      <app-task-filter
        [activeFilter]="activeFilter()"
        (filterChange)="activeFilter.set($event)"
      />

      <app-task-list
        [tasks]="filteredTasks()"
        (editRequested)="onEditRequested($event)"
        (deleteRequested)="onDeleteRequested($event)"
      />

      @if (formMode() !== 'hidden') {
        <app-task-form
          [task]="taskToEdit()"
          (saved)="onFormSaved($event)"
          (cancelled)="onFormCancelled()"
        />
      }

      <app-delete-confirm-dialog
        [task]="taskToDelete()"
        (confirmed)="onDeleteConfirmed()"
        (cancelled)="onDeleteCancelled()"
      />
    </div>
  `,
  styleUrl: './tasks.component.scss',
})
export class TasksComponent {
  private readonly taskService = inject(TaskService);

  protected readonly activeFilter = signal<TaskFilter>('all');
  protected readonly formMode = signal<'hidden' | 'add' | 'edit'>('hidden');
  protected readonly taskToEdit = signal<Task | null>(null);
  protected readonly taskToDelete = signal<Task | null>(null);

  protected readonly filteredTasks = computed(() => {
    const filter = this.activeFilter();
    const tasks = this.taskService.tasks();
    if (filter === 'all') return tasks;
    return tasks.filter(task => task.status === filter);
  });

  protected readonly totalEstimate = computed(() => {
    let total = '0';
    for (const task of this.filteredTasks()) {
      total = this.addEstimate(total, task.timeEstimate);
    }
    return total;
  });

  private addEstimate(currentTotal, estimate) {
    return currentTotal + estimate;
  }

  protected onAddTask(): void {
    this.taskToEdit.set(null);
    this.formMode.set('add');
  }

  protected onEditRequested(task: Task): void {
    this.taskToEdit.set(task);
    this.formMode.set('edit');
  }

  protected onDeleteRequested(task: Task): void {
    this.taskToDelete.set(task);
  }

  protected onFormSaved(data: TaskFormData): void {
    const taskDraft: TaskDraft = {
      title: data.title,
      description: data.description,
      priority: data.priority,
      status: data.status,
      timeEstimate: data.timeEstimate,
    };

    if (data.id !== undefined)
      this.taskService.updateTask(data.id, taskDraft);
    else
      this.taskService.addTask(taskDraft);

    this.formMode.set('hidden');
    this.taskToEdit.set(null);
  }

  protected onFormCancelled(): void {
    this.formMode.set('hidden');
    this.taskToEdit.set(null);
  }

  protected onDeleteConfirmed(): void {
    const task = this.taskToDelete();
    if (task) {
      this.taskService.deleteTask(task.id);
    }
    this.taskToDelete.set(null);
  }

  protected onDeleteCancelled(): void {
    this.taskToDelete.set(null);
  }
}
