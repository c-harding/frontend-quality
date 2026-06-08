import { Component } from '@angular/core';
import { ErrorToastHostComponent } from './error-toast-host.component';
import { TasksComponent } from './tasks/tasks.component';

@Component({
  selector: 'app-root',
  imports: [TasksComponent, ErrorToastHostComponent],
  template: `
    <app-tasks />
    <app-error-toast-host />
  `,
  styleUrl: './app.scss',
})
export class App {}
