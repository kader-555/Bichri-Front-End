import { Component, DOCUMENT, effect, inject } from '@angular/core';
import { AuthModalService } from '../../../services/auth-modal.service';
import { LoginComponent } from '../login/login.component';
import { RegisterComponent } from '../register/register.component';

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

  constructor() {
    // Lock page scroll while the popup is open.
    effect(() => {
      this.document.body.classList.toggle('auth-modal-open', this.modal.isOpen());
    });
  }

  onBackdropClick(event: MouseEvent): void {
    // Only a click on the backdrop itself, not inside the dialog.
    if (event.target === event.currentTarget) this.modal.close();
  }
}
