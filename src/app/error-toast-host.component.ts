import { Component, inject } from '@angular/core';
import { ErrorToastService } from './error-toast.service';

@Component({
  selector: 'app-error-toast-host',
  template: `
    <div class="error-toast-stack" aria-live="polite" aria-atomic="false">
      @for (toast of toastService.toasts(); track toast.id) {
        <div class="error-toast" role="status">
          <div class="error-toast__content">
            <p class="error-toast__message">{{ toast.message }}</p>
            @if (toast.trace) {
              <pre class="error-toast__trace">{{ toast.trace }}</pre>
            }
          </div>
          <button
            class="error-toast__close"
            type="button"
            (click)="toastService.dismiss(toast.id)"
            aria-label="Dismiss error message"
          >
            x
          </button>
        </div>
      }
    </div>
  `,
  styleUrl: './error-toast-host.component.scss',
})
export class ErrorToastHostComponent {
  protected readonly toastService = inject(ErrorToastService);
}
