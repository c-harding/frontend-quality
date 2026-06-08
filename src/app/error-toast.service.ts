import { Injectable, signal } from '@angular/core';

export interface ErrorToast {
  id: number;
  message: string;
  trace?: string;
}

@Injectable({ providedIn: 'root' })
export class ErrorToastService {
  private nextId = 1;
  private readonly toastsState = signal<ErrorToast[]>([]);
  readonly toasts = this.toastsState.asReadonly();

  show(message: string, trace?: string): void {
    const toast: ErrorToast = {
      id: this.nextId++,
      message,
      trace,
    };
    this.toastsState.update(current => [...current, toast]);

    // Auto-dismiss after a short delay so repeated errors do not permanently block the UI.
    globalThis.setTimeout(() => this.dismiss(toast.id), 6000);
  }

  dismiss(id: number): void {
    this.toastsState.update(current => current.filter(toast => toast.id !== id));
  }
}
