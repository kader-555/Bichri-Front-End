import { Component, DOCUMENT, ElementRef, effect, inject, viewChild } from '@angular/core';
import { AuthModalService } from '../../../services/auth-modal.service';
import { LoginComponent } from '../login/login.component';
import { RegisterComponent } from '../register/register.component';
import { DialogFocus, trapTab } from '../../../shared/dialog-focus';

@Component({
  selector: 'app-auth-modal',
  imports: [LoginComponent, RegisterComponent],
  templateUrl: './auth-modal.component.html',
  styleUrl: './auth-modal.component.css',
  host: { '(document:keydown.escape)': 'modal.close()' },
})
export class AuthModalComponent {
  protected modal = inject(AuthModalService);
  private document = inject(DOCUMENT);
  private focus = new DialogFocus(this.document);

  /** Defined only while the popup is rendered. */
  private dialog = viewChild<ElementRef<HTMLElement>>('dialog');

  constructor() {
    // Lock page scroll while the popup is open.
    effect(() => {
      this.document.body.classList.toggle('auth-modal-open', this.modal.isOpen());
    });

    // Focus the first field when the popup appears, give focus back when it closes.
    let wasOpen = false;
    effect(() => {
      const dialog = this.dialog()?.nativeElement;
      if (dialog && !wasOpen) this.focus.opened(dialog, 'input');
      if (!dialog && wasOpen) this.focus.closed();
      wasOpen = !!dialog;
    });
  }

  onKeydown(event: KeyboardEvent, dialog: HTMLElement): void {
    trapTab(event, dialog);
  }

  onBackdropClick(event: MouseEvent): void {
    // Only a click on the backdrop itself, not inside the dialog.
    if (event.target === event.currentTarget) this.modal.close();
  }
}
