import { Component, DOCUMENT, ElementRef, effect, inject, viewChild } from '@angular/core';
import { ConfirmService } from '../../services/confirm.service';
import { DialogFocus, trapTab } from '../dialog-focus';

@Component({
  selector: 'app-confirm-dialog',
  templateUrl: './confirm-dialog.component.html',
  styleUrl: './confirm-dialog.component.css',
  host: { '(document:keydown.escape)': 'onEscape()' },
})
export class ConfirmDialogComponent {
  protected confirm = inject(ConfirmService);
  private document = inject(DOCUMENT);
  private focus = new DialogFocus(this.document);

  /** Defined only while the popup is rendered. */
  private dialog = viewChild<ElementRef<HTMLElement>>('dialog');

  constructor() {
    // Lock page scroll while the popup is open.
    effect(() => {
      this.document.body.classList.toggle('confirm-open', this.confirm.options() !== null);
    });

    // Focus the safe choice (cancel) when the popup appears, give focus back when it closes.
    let wasOpen = false;
    effect(() => {
      const dialog = this.dialog()?.nativeElement;
      if (dialog && !wasOpen) this.focus.opened(dialog, '.confirm-cancel');
      if (!dialog && wasOpen) this.focus.closed();
      wasOpen = !!dialog;
    });
  }

  onKeydown(event: KeyboardEvent, dialog: HTMLElement): void {
    trapTab(event, dialog);
  }

  onEscape(): void {
    if (this.confirm.options()) this.confirm.answer(false);
  }

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) this.confirm.answer(false);
  }
}