import { Component, DestroyRef, OnDestroy, computed, inject, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { catchError, forkJoin, map, of, switchMap } from 'rxjs';
import { ProductService } from '../../services/product.service';
import type { Category, City, ProductPayload } from '../../models';

interface PickedImage {
  file: File;
  url: string; // local preview URL
}

interface CategoryGroup {
  parent: Category;
  children: Category[];
}

type PublishField = 'title' | 'description' | 'price' | 'category_id' | 'city_id';

const MAX_IMAGES = 8;
const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5 MB

@Component({
  selector: 'app-publish',
  imports: [ReactiveFormsModule, DecimalPipe],
  templateUrl: './publish.component.html',
  styleUrl: './publish.component.css',
})
export class PublishComponent implements OnDestroy {
  private fb = inject(NonNullableFormBuilder);
  private productService = inject(ProductService);
  private router = inject(Router);
  private destroyRef = inject(DestroyRef);

  readonly maxImages = MAX_IMAGES;
  readonly titleMax = 200;
  readonly descriptionMax = 500;

  categories = signal<Category[]>([]);
  cities = signal<City[]>([]);
  images = signal<PickedImage[]>([]);
  imageError = signal<string | null>(null);
  dragging = signal(false);
  submitting = signal(false);
  generalError = signal<string | null>(null);

  form = this.fb.group({
    title: ['', [Validators.required, Validators.maxLength(this.titleMax)]],
    description: ['', [Validators.required, Validators.maxLength(this.descriptionMax)]],
    price: this.fb.control<number | null>(null, [
      Validators.required,
      Validators.min(1),
      Validators.max(9_999_999_999),
    ]),
    category_id: this.fb.control<number | null>(null, Validators.required),
    city_id: this.fb.control<number | null>(null, Validators.required),
  });

  /** Form value as a signal, for the live preview and the counters. */
  formValue = toSignal(this.form.valueChanges, { initialValue: this.form.getRawValue() });

  /** Parents with their subcategories, for <optgroup>. */
  categoryGroups = computed<CategoryGroup[]>(() => {
    const all = this.categories();
    return all
      .filter((c) => c.parent_id === null)
      .map((parent) => ({
        parent,
        children: all.filter((c) => c.parent_id === parent.id),
      }));
  });

  cityName = computed(
    () => this.cities().find((c) => c.id === this.formValue().city_id)?.name ?? null,
  );

  constructor() {
    this.productService
      .getCategories()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (list) => this.categories.set(list),
        error: () => this.generalError.set('تعذّر تحميل الفئات'),
      });

    this.productService
      .getCities()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (list) => this.cities.set(list),
        error: () => this.generalError.set('تعذّر تحميل المدن'),
      });
  }

  // ---------- Images ----------

  onFilesSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.addFiles(Array.from(input.files ?? []));
    input.value = ''; // lets the user pick the same file again after removing it
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault(); // required, otherwise the browser opens the file
    this.dragging.set(true);
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    this.dragging.set(false);
    this.addFiles(Array.from(event.dataTransfer?.files ?? []));
  }

  private addFiles(files: File[]): void {
    this.imageError.set(null);

    const valid = files.filter((f) => f.type.startsWith('image/') && f.size <= MAX_IMAGE_SIZE);
    if (valid.length < files.length) {
      this.imageError.set('بعض الملفات ليست صورًا أو حجمها أكبر من 5 ميغابايت');
    }

    const room = MAX_IMAGES - this.images().length;
    if (valid.length > room) {
      this.imageError.set(`يمكنك إضافة ${MAX_IMAGES} صور كحد أقصى`);
    }

    const added = valid.slice(0, room).map((file) => ({ file, url: URL.createObjectURL(file) }));
    this.images.update((list) => [...list, ...added]);
  }

  removeImage(index: number): void {
    URL.revokeObjectURL(this.images()[index].url);
    this.images.update((list) => list.filter((_, i) => i !== index));
  }

  makeCover(index: number): void {
    this.images.update((list) => [list[index], ...list.filter((_, i) => i !== index)]);
  }

  ngOnDestroy(): void {
    this.images().forEach((img) => URL.revokeObjectURL(img.url));
  }

  // ---------- Submit ----------

  submit(): void {
    const noImages = this.images().length === 0;
    if (noImages) this.imageError.set('أضف صورة واحدة على الأقل');

    if (this.form.invalid || noImages) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitting.set(true);
    this.generalError.set(null);

    const v = this.form.getRawValue();
    const payload: ProductPayload = {
      title: v.title.trim(),
      description: v.description.trim(),
      price: v.price!,
      category_id: v.category_id!,
      city_id: v.city_id!,
      is_available: true,
    };

    this.productService
      .createProduct(payload)
      .pipe(
        switchMap((product) => {
          const uploads = this.images().map((img, position) =>
            this.productService.uploadImage(product.id, img.file, position).pipe(
              map(() => true),
              catchError(() => of(false)), // one failed image must not cancel the others
            ),
          );
          return forkJoin(uploads).pipe(
            map((results) => ({ id: product.id, failed: results.filter((ok) => !ok).length })),
          );
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: ({ id, failed }) => {
          if (failed) console.warn(`${failed} image(s) failed to upload`);
          this.router.navigate(['/product', id]);
        },
        error: (err: HttpErrorResponse) => {
          this.submitting.set(false);
          this.generalError.set(this.messageFor(err));
        },
      });
  }

  private messageFor(err: HttpErrorResponse): string {
    if (err.status === 0) return 'تعذّر الاتصال بالخادم، تحقق من الاتصال';
    if (err.status === 401) return 'انتهت الجلسة، سجّل الدخول مجددًا';
    if (err.status === 400) return 'تحقق من البيانات المدخلة';
    return 'حدث خطأ، حاول مرة أخرى';
  }

  isInvalid(name: PublishField): boolean {
    const c = this.form.controls[name];
    return c.invalid && c.touched;
  }
}