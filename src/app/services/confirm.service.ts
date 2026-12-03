import { Injectable, signal } from '@angular/core';

export interface ConfirmOptions {
  title: string;
  message?: string;
  confirmText?: string;
  cancelText?: string;
  /** Bootstrap icon name without "bi-", e.g. "box-arrow-left". */
  icon?: string;
  /** Red confirm button, for destructive actions (delete). */
  danger?: boolean;
}

/** Shows an "are you sure?" popup from anywhere and waits for the answer. */
@Injectable({ providedIn: 'root' })
export class ConfirmService {
  readonly options = signal<ConfirmOptions | null>(null);
  private resolve: ((ok: boolean) => void) | null = null;

  ask(options: ConfirmOptions): Promise<boolean> {
    this.resolve?.(false); // another popup was still open: answer it with "no"
    this.options.set(options);
    return new Promise<boolean>((resolve) => (this.resolve = resolve));
  }

  answer(ok: boolean): void {
    this.resolve?.(ok);
    this.resolve = null;
    this.options.set(null);
  }
}