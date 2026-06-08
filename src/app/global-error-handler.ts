import { ErrorHandler, Injectable, inject } from '@angular/core';
import { ErrorToastService } from './error-toast.service';

@Injectable()
export class GlobalErrorHandler implements ErrorHandler {
  private readonly toastService = inject(ErrorToastService);

  handleError(error: unknown): void {
    const message = this.toMessage(error);
    const trace = this.toTrace(error);
    this.toastService.show(message, trace);

    // Keep default console visibility for debugging during the exercise.
    console.error(error);
  }

  private toMessage(error: unknown): string {
    if (error instanceof Error) {
      return error.message || 'Unexpected application error';
    }

    if (typeof error === 'string') {
      return error;
    }

    return 'Unexpected application error';
  }

  private toTrace(error: unknown): string {
    if (error instanceof Error) {
      if (error.stack) {
        return error.stack;
      }
      return `${error.name}: ${error.message}`;
    }

    if (typeof error === 'string') {
      return error;
    }

    try {
      return JSON.stringify(error, null, 2);
    } catch {
      return String(error);
    }
  }
}
