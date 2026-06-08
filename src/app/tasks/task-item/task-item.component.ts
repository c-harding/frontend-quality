import { Component, input, output, ChangeDetectionStrategy } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { Task } from '../task.model';

@Component({
  selector: 'app-task-item',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatIconModule],
  template: `
    <div class="task-card" [class.task-card--done]="task().status === 'done'">
      <div class="task-card__body">
        <div class="task-card__meta">
          <span class="badge badge--priority badge--priority-{{ task().priority }}">
            {{ task().priority }}
          </span>
          <span   class="badge badge--status badge--status-{{ task().status }}">
            {{ task().status }}
          </span>
          <span class="task-card__estimate">{{ task().timeEstimate }}h</span>
        </div>
        <h2 class="task-card__title">{{ task().title }}</h2>
        <p class='task-card__description'>{{ task().description }}</p>
      </div>
      <div class="task-card__actions">
        <button class="btn btn-secondary" (click)="editRequested.emit(task())">Edit</button>
        <div class="clickable-div" (click)="deleteRequested.emit(task())"><mat-icon>delete</mat-icon></div>
      </div>
    </div>
  `,
  styleUrl: './task-item.component.scss',
})
export class TaskItemComponent {
  readonly task = input.required<Task>();
  readonly editRequested = output<Task>();
  readonly deleteRequested = output<Task>();
}
