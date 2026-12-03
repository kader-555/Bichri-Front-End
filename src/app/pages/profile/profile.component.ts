import { Component, DestroyRef, computed, effect, inject, signal, untracked } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { ConfirmService } from '../../services/confirm.service';

/** UI texts (kept together so they are easy to extract for translation later). */
const TEXT = {
  title: 'الملف الشخصي',
  subtitle: 'حدّث معلوماتك وصورتك ليتعرّف عليك المشترون بسهولة.',
  memberSince: 'عضو منذ',
  changePhoto: 'تغيير الصورة',
  removePhoto: 'حذف الصورة',
  savePhoto: 'حفظ الصورة',
  cancel: 'إلغاء',
  photoHint: 'JPG أو PNG أو WEBP، بحجم 3 ميغابايت كحد أقصى.',
  infoTitle: 'المعلومات الشخصية',
  username: 'اسم المستخدم',
  joinDate: 'تاريخ الانضمام',
  firstName: 'الاسم الأول',
  lastName: 'اسم العائلة',
  email: 'البريد الإلكتروني',
  phone: 'رقم الهاتف',
  whatsapp: 'رقم واتساب',
  phoneHint: '8 أرقام',
  save: 'حفظ التغييرات',
  saving: 'جارٍ الحفظ…',
  saved: 'تم حفظ التغييرات بنجاح.',
  photoSaved: 'تم تحديث الصورة.',
  photoRemoved: 'تم حذف الصورة.',
  passwordTitle: 'تغيير كلمة المرور',
  oldPassword: 'كلمة المرور الحالية',
  newPassword: 'كلمة المرور الجديدة',
  confirmPassword: 'تأكيد كلمة المرور الجديدة',
  changePassword: 'تغيير كلمة المرور',
  passwordChanged: 'تم تغيير كلمة المرور بنجاح.',
  confirmRemoveTitle: 'حذف صورة الملف الشخصي',
  confirmRemoveMessage: 'ستُستبدل صورتك بالصورة الافتراضية.',
  confirmRemoveOk: 'حذف',
  errors: {
    required: 'هذا الحقل مطلوب.',
    email: 'أدخل بريدًا إلكترونيًا صحيحًا.',
    phone: 'يجب أن يتكون الرقم من 8 أرقام.',
    minPassword: 'كلمة المرور يجب أن تتكون من 8 أحرف على الأقل.',
    mismatch: 'كلمتا المرور غير متطابقتين.',
    fileType: 'صيغة الصورة غير مدعومة. استخدم JPG أو PNG أو WEBP.',
    fileSize: 'حجم الصورة يجب ألا يتجاوز 3 ميغابايت.',
    network: 'تعذّر الاتصال بالخادم، تحقق من الاتصال.',
    session: 'انتهت الجلسة، سجّل الدخول مجددًا.',
    generic: 'حدث خطأ، حاول مرة أخرى.',
    check: 'تحقق من البيانات المدخلة.',
  },
} as const;

const DEFAULT_AVATAR = '/images/avatar.png';
const AVATAR_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const AVATAR_MAX_SIZE = 3 * 1024 * 1024; // 3 MB, same as the backend
const PHONE_PATTERN = /^\d{8}$/;

/** Field errors from DRF: { field: ["message", ...] } → { field: "message" }. */
type FieldErrors = Record<string, string>;
type InfoField = 'first_name' | 'last_name' | 'email' | 'phone_number' | 'whatsapp_number';
type PasswordField = 'old_password' | 'new_password' | 'confirm';

function passwordsMatch(group: AbstractControl): ValidationErrors | null {
  const { new_password, confirm } = group.value as { new_password: string; confirm: string };
  return confirm && new_password !== confirm ? { mismatch: true } : null;
}

@Component({
  selector: 'app-profile',
  imports: [ReactiveFormsModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css',
})
export class ProfileComponent {
  private readonly auth = inject(AuthService);
  private readonly confirm = inject(ConfirmService);
  private readonly fb = inject(FormBuilder).nonNullable;

  readonly text = TEXT;
  readonly defaultAvatar = DEFAULT_AVATAR;
  readonly user = this.auth.currentUser;

  // ----- Info form -----
  readonly form = this.fb.group({
    first_name: ['', Validators.maxLength(150)],
    last_name: ['', Validators.maxLength(150)],
    email: ['', Validators.email],
    phone_number: ['', Validators.pattern(PHONE_PATTERN)],
    whatsapp_number: ['', Validators.pattern(PHONE_PATTERN)],
  });
  readonly saving = signal(false);
  readonly saved = signal(false);
  readonly formError = signal<string | null>(null);
  readonly fieldErrors = signal<FieldErrors>({});

  // ----- Avatar -----
  /** File picked but not saved yet, and its local preview URL. */
  readonly pendingFile = signal<File | null>(null);
  readonly previewUrl = signal<string | null>(null);
  readonly avatarBusy = signal(false);
  readonly avatarError = signal<string | null>(null);
  readonly avatarMessage = signal<string | null>(null);

  readonly avatarUrl = computed(() => this.previewUrl() || this.user()?.image || DEFAULT_AVATAR);
  readonly hasImage = computed(() => !!this.user()?.image);

  // ----- Password form -----
  readonly passwordForm = this.fb.group(
    {
      old_password: ['', Validators.required],
      new_password: ['', [Validators.required, Validators.minLength(8)]],
      confirm: ['', Validators.required],
    },
    { validators: passwordsMatch },
  );
  readonly passwordSaving = signal(false);
  readonly passwordSaved = signal(false);
  readonly passwordError = signal<string | null>(null);
  readonly passwordFieldErrors = signal<FieldErrors>({});

  readonly fullName = computed(() => {
    const u = this.user();
    if (!u) return '';
    return [u.first_name, u.last_name].filter(Boolean).join(' ') || u.username;
  });

  readonly joinDate = computed(() => {
    const joined = this.user()?.date_joined;
    if (!joined) return '—';
    return new Intl.DateTimeFormat('ar-u-nu-latn', { day: 'numeric', month: 'long', year: 'numeric' })
      .format(new Date(joined));
  });

  constructor() {
    // Fill the form with the user's data (and again after each save), unless they are typing.
    effect(() => {
      const u = this.user();
      if (!u) return;
      untracked(() => {
        if (this.form.dirty) return;
        this.form.reset({
          first_name: u.first_name ?? '',
          last_name: u.last_name ?? '',
          email: u.email ?? '',
          phone_number: u.phone_number ?? '',
          whatsapp_number: u.whatsapp_number ?? '',
        });
      });
    });

    // Hide the success message as soon as the user edits again.
    this.form.valueChanges.subscribe(() => this.saved.set(false));
    this.passwordForm.valueChanges.subscribe(() => this.passwordSaved.set(false));

    inject(DestroyRef).onDestroy(() => this.clearPreview());
  }

  // ================= Info =================

  /** Error to show under a field: the server message first, then the local one. */
  infoError(field: InfoField): string | null {
    const server = this.fieldErrors()[field];
    if (server) return server;
    const control = this.form.controls[field];
    if (!control.touched || !control.errors) return null;
    if (control.errors['email']) return TEXT.errors.email;
    if (control.errors['pattern']) return TEXT.errors.phone;
    return TEXT.errors.check;
  }

  /** Remove the server error of a field once the user changes it. */
  clearFieldError(field: string): void {
    if (!this.fieldErrors()[field]) return;
    const { [field]: _, ...rest } = this.fieldErrors();
    this.fieldErrors.set(rest);
  }

  saveInfo(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid || this.saving()) return;

    this.saving.set(true);
    this.saved.set(false);
    this.formError.set(null);
    this.fieldErrors.set({});

    const value = this.form.getRawValue();
    this.auth
      .updateMe({
        ...value,
        // An empty number means "no number".
        phone_number: value.phone_number.trim() || null,
        whatsapp_number: value.whatsapp_number.trim() || null,
      })
      .subscribe({
        next: () => {
          this.saving.set(false);
          this.form.markAsPristine();
          this.saved.set(true);
        },
        error: (err: HttpErrorResponse) => {
          this.saving.set(false);
          const fields = toFieldErrors(err);
          this.fieldErrors.set(fields);
          this.formError.set(fields['non_field_errors'] ?? fields['detail'] ?? messageFor(err));
        },
      });
  }

  // ================= Avatar =================

  onFileSelected(input: HTMLInputElement): void {
    const file = input.files?.[0];
    input.value = ''; // so picking the same file again still fires (change)
    if (!file) return;

    this.avatarMessage.set(null);
    if (!AVATAR_TYPES.includes(file.type)) {
      this.avatarError.set(TEXT.errors.fileType);
      return;
    }
    if (file.size > AVATAR_MAX_SIZE) {
      this.avatarError.set(TEXT.errors.fileSize);
      return;
    }
    this.avatarError.set(null);
    this.clearPreview();
    this.pendingFile.set(file);
    this.previewUrl.set(URL.createObjectURL(file));
  }

  cancelAvatar(): void {
    this.clearPreview();
    this.avatarError.set(null);
  }

  saveAvatar(): void {
    const file = this.pendingFile();
    if (!file || this.avatarBusy()) return;
    this.avatarBusy.set(true);
    this.avatarError.set(null);
    this.auth.uploadAvatar(file).subscribe({
      next: () => {
        this.avatarBusy.set(false);
        this.clearPreview();
        this.avatarMessage.set(TEXT.photoSaved);
      },
      error: (err: HttpErrorResponse) => {
        this.avatarBusy.set(false);
        this.avatarError.set(toFieldErrors(err)['image'] ?? messageFor(err) ?? TEXT.errors.generic);
      },
    });
  }

  async removeAvatar(): Promise<void> {
    if (this.avatarBusy()) return;
    const ok = await this.confirm.ask({
      title: TEXT.confirmRemoveTitle,
      message: TEXT.confirmRemoveMessage,
      confirmText: TEXT.confirmRemoveOk,
      cancelText: TEXT.cancel,
      icon: 'trash3',
      danger: true,
    });
    if (!ok) return;

    this.avatarBusy.set(true);
    this.avatarError.set(null);
    this.avatarMessage.set(null);
    this.auth.removeAvatar().subscribe({
      next: () => {
        this.avatarBusy.set(false);
        this.avatarMessage.set(TEXT.photoRemoved);
      },
      error: (err: HttpErrorResponse) => {
        this.avatarBusy.set(false);
        this.avatarError.set(toFieldErrors(err)['image'] ?? messageFor(err) ?? TEXT.errors.generic);
      },
    });
  }

  onAvatarError(event: Event): void {
    const img = event.target as HTMLImageElement;
    if (!img.src.endsWith(DEFAULT_AVATAR)) img.src = DEFAULT_AVATAR;
  }

  private clearPreview(): void {
    const url = this.previewUrl();
    if (url) URL.revokeObjectURL(url);
    this.previewUrl.set(null);
    this.pendingFile.set(null);
  }

  // ================= Password =================

  passwordFieldError(field: PasswordField): string | null {
    const server = this.passwordFieldErrors()[field];
    if (server) return server;
    const control = this.passwordForm.controls[field];
    if (!control.touched) return null;
    if (control.errors?.['required']) return TEXT.errors.required;
    if (control.errors?.['minlength']) return TEXT.errors.minPassword;
    if (field === 'confirm' && this.passwordForm.errors?.['mismatch']) return TEXT.errors.mismatch;
    return null;
  }

  clearPasswordError(field: string): void {
    if (!this.passwordFieldErrors()[field]) return;
    const { [field]: _, ...rest } = this.passwordFieldErrors();
    this.passwordFieldErrors.set(rest);
  }

  changePassword(): void {
    this.passwordForm.markAllAsTouched();
    if (this.passwordForm.invalid || this.passwordSaving()) return;

    this.passwordSaving.set(true);
    this.passwordSaved.set(false);
    this.passwordError.set(null);
    this.passwordFieldErrors.set({});

    const { old_password, new_password } = this.passwordForm.getRawValue();
    this.auth.changePassword({ old_password, new_password }).subscribe({
      next: () => {
        this.passwordSaving.set(false);
        this.passwordForm.reset();
        this.passwordSaved.set(true);
      },
      error: (err: HttpErrorResponse) => {
        this.passwordSaving.set(false);
        const fields = toFieldErrors(err);
        this.passwordFieldErrors.set(fields);
        this.passwordError.set(fields['non_field_errors'] ?? fields['detail'] ?? messageFor(err));
      },
    });
  }
}

/** DRF 400 body → first message of each field. */
function toFieldErrors(err: HttpErrorResponse): FieldErrors {
  if (err.status !== 400 || !err.error || typeof err.error !== 'object') return {};
  const result: FieldErrors = {};
  for (const [field, value] of Object.entries(err.error as Record<string, unknown>)) {
    const message = Array.isArray(value) ? value[0] : value;
    if (typeof message === 'string') result[field] = message;
  }
  return result;
}

/** General message for errors that are not tied to a field. Null for field errors. */
function messageFor(err: HttpErrorResponse): string | null {
  if (err.status === 0) return TEXT.errors.network;
  if (err.status === 401) return TEXT.errors.session;
  if (err.status === 400) return null; // shown under the fields
  return TEXT.errors.generic;
}
