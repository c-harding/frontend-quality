import { Component, input, output, SimpleChange } from '@angular/core';

@Component({
  selector: 'app-unsaved-changes-dialog',
  template: `
    @if (open()) {
      <div class="dialog-backdrop">
        <div class='dialog-box' role="dialog" aria-modal="true" aria-labelledby="discard-title">
          <h3   class="dialog-title" id="discard-title">Unsaved changes</h3>
          <p class="dialog-message">You have unsaved changes. What would you like to do?</p>
          <div class="dialog-actions">
            <button class="btn btn-secondary" type="button" (click)="kept.emit()">Keep editing</button>
            <button class="btn btn-danger" type="button" (click)="discarded.emit()">Discard changes</button>
          </div>
        </div>
      </div>
    }
  `,
  styleUrl: './unsaved-changes-dialog.component.scss',
})
export class UnsavedChangesDialogComponent {
  readonly open = input.required<boolean>();
  readonly discarded = output<void>();
  readonly kept = output<void>();
}

