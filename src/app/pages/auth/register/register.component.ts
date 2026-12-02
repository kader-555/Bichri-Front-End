import { Component, inject, signal } from '@angular/core';
import {
  AbstractControl, NonNullableFormBuilder, ReactiveFormsModule,
  ValidationErrors, Validators,
} from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http'
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../services/auth.service'; 

// Group-level validator : checks two fields against each other
function passwordsMatch(group : AbstractControl): ValidationErrors | null {
  const password = group.get('password')?.value; 
  const confirm = group.get('confirmPassword')?.value;
  return password && confirm && password !== confirm ? { passwordMismatch : true } : null;
}
@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: '../auth.css',
})
export class RegisterComponent {
  private fb = inject(NonNullableFormBuilder)
  private auth = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  submitting = signal(false);
  generalError = signal<string | null>(null);

  form = this.fb.group(
    {
      username: ['', [Validators.required, Validators.maxLength(150)]],
      first_name: [''],
      last_name: [''],
      email: ['', Validators.email],
      phone_number: ['', [Validators.required, Validators.pattern(/^\d{8}$/)]],
      whatsapp_number: ['', Validators.pattern(/^\d{8}$/)],
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', Validators.required],
    },
    { validators: passwordsMatch },
  );
  
  submit() {
    if (this.form.invalid){
      this.form.markAllAsTouched();
      return;
    }
    this.submitting.set(true);
    this.generalError.set(null);

    const { confirmPassword, ...data} = this.form.getRawValue();

    this.auth.register(data).subscribe({
      next: () => {
        const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') ?? '/';
        this.router.navigateByUrl(returnUrl);
      },
      error: (err: HttpErrorResponse) => {  
        this.submitting.set(false);
        this.applyServerErrors(err);
      },  
    });
  }

  private applyServerErrors(err : HttpErrorResponse) {
    if (err.status === 400 && err.error && typeof err.error === 'object') {
      for (const [field, messages] of Object.entries(err.error)){
        const text = Array.isArray(messages) ? messages.join(' ') : String(messages);
        const control = this.form.get(field);
        if (control) control.setErrors({ server : text });
        else this.generalError.set(text)
      }
    } else {
      this.generalError.set('تعذّر إنشاء الحساب, حاول مرة أخرى')
    }
  }

  isInvalid(name: string): boolean {
    const c = this.form.get(name);
    return !!c && c.invalid && c.touched;
  }

  errorText(name: string): string | null {
    const e = this.form.get(name)?.errors;
    if (!e) return null;
    if (e['server']) return e['server'];
    if (e['required']) return 'هذا الحقل مطلوب';
    if (e['minlength']) return `يجب أن يحتوي على ${e['minlength'].requiredLength} أحرف على الأقل`;
    if (e['maxlength']) return 'النص طويل جدًا';
    if (e['email']) return 'البريد الإلكتروني غير صالح';
    if (e['pattern']) return 'الرقم يجب أن يتكون من 8 أرقام';
    return null;
  }
}
