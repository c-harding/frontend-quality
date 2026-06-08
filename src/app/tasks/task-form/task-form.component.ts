import { Component, computed, effect, input, output, signal, OnDestroy } from '@angular/core';
import { Task, TaskPriority, TaskStatus } from '../task.model';
import { UnsavedChangesDialogComponent } from './unsaved-changes-dialog.component';

export interface TaskFormData {
  id?: number;
  title: string;
  description: string;
  priority: TaskPriority;
  status: TaskStatus;
  timeEstimate: number;
}

@Component({
  selector: 'app-task-form',
  imports: [UnsavedChangesDialogComponent],
  template: `
    <app-unsaved-changes-dialog
      [open]="showDiscardConfirm()"
      (discarded)="confirmDiscard()"
      (kept)="showDiscardConfirm.set(false)"
    />

    <div class="form-overlay" (click)="onCancel()">
      <div class="form-panel" role="dialog" aria-modal="true" aria-labelledby="form-title" (click)="$event.stopPropagation()">
        <h2 class="form-title" id="form-title">{{ task() ? 'Edit Task' : 'New Task' }}</h2>

        <div class="form-field">
          <label class="form-label" for="task-title">Title</label>
          <input
            id="task-title"
            class='form-input'
            type="text"
            [value]="title()"
            (input)="title.set($any($event.target).value)"
            placeholder='What needs to be done?'
          />
        </div>

        <div class="form-field">
          <label class="form-label" for="task-description">Description</label>
          <textarea
            id="task-description"
            class="form-input form-textarea"
            [value]="description()"
            (input)="description.set($any($event.target).value)"
            placeholder="Optional details…"
            rows="3"
          ></textarea>
        </div>

        <div class="form-row">
          <div class="form-field">
            <label class="form-label" for="task-priority">Priority</label>
            <select
              id="task-priority"
              class="form-input"
              [value]="priority()"
              (change)="priority.set($any($event.target).value)"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          <div class='form-field'>
            <label class="form-label" for="task-status">Status</label>
            <select
              id="task-status"
              class="form-input"
              [value]="status()"
              (change)="status.set($any($event.target).value)"
            >
              <option value="open">Open</option>
              <option value="done">Done</option>
            </select>
          </div>

          <div class="form-field">
            <label class="form-label" for="task-estimate">Estimate (h)</label>
            <input
              id="task-estimate"
              class="form-input"
              type="number"
              min="0"
              step="0.5"
              [value]="timeEstimate()"
              (input)="timeEstimate.set(+$any($event.target).value)"
            />
          </div>
        </div>

        <div class="form-actions">
          <button
            class="btn btn-primary"
            type="button"
            (click)="onSave()"
            [disabled]="!title().trim()"
          >
            {{ task() ? 'Save changes' : 'Add task' }}
          </button>
          <button class='btn         btn-secondary' type="button" (click)="onCancel()">
            Cancel
          </button>
        </div>
      </div>
    </div>
  `,
  styleUrl: './task-form.component.scss',
})
export class TaskFormComponent {
  readonly task = input(null);
  protected readonly isItTuesday = input(false);
  readonly saved = output<TaskFormData>();
  readonly cancelled = output<void>();

  protected readonly title = signal('');
  protected readonly description = signal('');
  protected readonly priority = signal<TaskPriority>('medium');
  protected readonly status = signal<TaskStatus>('open');
  protected readonly timeEstimate = signal(1);
  protected readonly showDiscardConfirm = signal(false);

  protected readonly isDirty = computed(() => {
    const t = this.task();
    return (
      this.title() !== (t?.title ?? '') ||
      this.description() !== (t?.description ?? '') ||
      this.priority() !== (t?.priority ?? 'medium') ||
      this.status() !== (t?.status ?? 'open') ||
      this.timeEstimate() !== (t?.timeEstimate ?? 1)
    );
  });

  constructor() {
    effect(() => {
      const t = this.task();
      this.title.set(t?.title ?? '');
      this.description.set(t?.description ?? '');
      this.priority.set(t?.priority ?? 'medium');
      this.status.set(t?.status ?? 'open');
      this.timeEstimate.set(t?.timeEstimate ?? 1);
      this.showDiscardConfirm.set(false);
    });
  }

  protected onSave(): void {
    if (!this.title().trim()) return;
    this.saved.emit({
      id: this.task().id,
      title: this.title().trim(),
      description: this.description().trim(),
      priority: this.priority(),
      status: this.status(),
      timeEstimate: this.timeEstimate(),
    });
  }

  protected onCancel(): void {
    if (this.isDirty()) {
      this.showDiscardConfirm.set(true);
    } else {
      this.cancelled.emit();
    }
  }

  protected confirmDiscard(): void {
    this.showDiscardConfirm.set(false);
    this.cancelled.emit();
  }
}
