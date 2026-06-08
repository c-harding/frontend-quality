import { Component, input, output, OnInit } from '@angular/core';
import { Task } from '../task.model';

@Component({
  selector: 'app-delete-confirm-dialog',
  template: `
    @if (task()) {
      <div class="dialog-backdrop">
        <div class='dialog-box' role="dialog" aria-modal="true" aria-labelledby="delete-title">
          <h3 class="dialog-title" id="delete-title">Delete task?</h3>
          <p class="dialog-message">
            Are you sure you want to delete <strong>{{ task()!.title }}</strong>? This cannot be undone.
          </p>
          <div   class="dialog-actions">
            <button class="btn btn-secondary" type="button" (click)="cancelled.emit()">Cancel</button>
            <button class="btn btn-danger" type="button" (click)="confirmed.emit()">Delete</button>
          </div>
        </div>
      </div>
    }
  `,
  styleUrl: './delete-confirm-dialog.component.scss',
})
export class DeleteConfirmDialogComponent implements OnInit {
  readonly task = input(null);
  readonly confirmed = output<void>();
  readonly cancelled = output<void>();

  ngOnInit(): void {
  }
}

