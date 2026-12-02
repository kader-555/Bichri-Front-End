import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { AuthService } from '../../../services/auth.service';
import { AuthModalService } from '../../../services/auth-modal.service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: '../auth.css',
})
export class LoginComponent {
  private fb = inject(NonNullableFormBuilder);
  private auth = inject(AuthService);
  protected modal = inject(AuthModalService);

  submitting = signal(false);
  generalError = signal<string | null>(null);
  showPassword = signal(false);

  form = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required],
  });

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.generalError.set(null);

    this.auth.login(this.form.getRawValue()).subscribe({
      next: () => this.modal.finish(),
      error: (err: HttpErrorResponse) => {
        this.submitting.set(false);
        this.generalError.set(this.messageFor(err));
      },
    });
  }

  private messageFor(err: HttpErrorResponse): string {
    if (err.status === 401) return 'اسم المستخدم أو كلمة المرور غير صحيحة';
    if (err.status === 0) return 'تعذّر الاتصال بالخادم، تحقق من الاتصال';
    return 'حدث خطأ، حاول مرة أخرى';
  }

  isInvalid(name: 'username' | 'password'): boolean {
    const c = this.form.controls[name];
    return c.invalid && c.touched;
  }
}