import { Component, DOCUMENT, effect, inject } from '@angular/core';
import { ConfirmService } from '../../services/confirm.service';

@Component({
  selector: 'app-confirm-dialog',
  templateUrl: './confirm-dialog.component.html',
  styleUrl: './confirm-dialog.component.css',
  host: { '(document:keydown.escape)': 'onEscape()' },
})
export class ConfirmDialogComponent {
  protected confirm = inject(ConfirmService);
  private document = inject(DOCUMENT);

  constructor() {
    // Lock page scroll while the popup is open.
    effect(() => {
      this.document.body.classList.toggle('confirm-open', this.confirm.options() !== null);
    });
  }

  onEscape(): void {
    if (this.confirm.options()) this.confirm.answer(false);
  }

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) this.confirm.answer(false);
  }
}