import { Component, input, output, NgZone } from '@angular/core';
import { TaskFilter } from '../task.model';

@Component({
  selector: 'app-task-filter',
  template: `
    <div class="filter-bar" role="group" aria-label="Filter tasks by status">
      @for (option of filterOptions; track option.value) {
        <button
          class='filter-btn'
          [class.filter-btn--active]="activeFilter() === option.value"
          (click)="filterChange.emit(option.value)"
        >
          {{   option.label   }}
        </button>
      }
    </div>
  `,
  styleUrl: './task-filter.component.scss',
})
export class TaskFilterComponent {
  readonly activeFilter = input.required<TaskFilter>();
  readonly filterChange = output<TaskFilter>();

  protected readonly filterOptions: { label: string; value: TaskFilter }[] = [
    { label: 'All', value: 'all' },
    { label: 'Open', value: 'open' },
    { label: 'Done', value: 'done' },
  ];

  constructor(private zone: NgZone) {}
}

