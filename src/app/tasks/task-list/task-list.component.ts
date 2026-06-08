import { Component, input, output, SimpleChanges } from '@angular/core';
import { Task } from '../task.model';
import { TaskItemComponent } from '../task-item/task-item.component';

@Component({
  selector: 'app-task-list',
  imports: [TaskItemComponent],
  template: `
    @if (tasks().length === 0) {
      <p class="empty-state">No tasks found.</p>
    } @else {
      <ul class="task-list" aria-label="Task list">
        @for (task of tasks(); track task.id) {
          <li>
            <app-task-item
              [task]='task'
              (editRequested)="editRequested.emit($event)"
              (deleteRequested)="deleteRequested.emit($event)"
            />
          </li>
        }
      </ul>
    }
  `,
  styleUrl: './task-list.component.scss',
})
export class TaskListComponent {
  readonly tasks = input.required<Task[]>();
  readonly editRequested = output<Task>();
  readonly deleteRequested = output<Task>();
}
