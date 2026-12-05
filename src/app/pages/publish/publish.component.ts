import { Component, DestroyRef, OnDestroy, computed, inject, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { Observable, catchError, forkJoin, map, of, switchMap } from 'rxjs';
import { ProductService } from '../../services/product.service';
import { AuthService } from '../../services/auth.service';
import type { Category, City, Product, ProductPayload } from '../../models';
import { toFieldErrors } from '../../shared/http-errors';

/** An image already on the server, or a new file picked by the user. */
type ImageItem =
  | { kind: 'existing'; id: number; url: string; position: number }
  | { kind: 'new'; file: File; url: string };

interface CategoryGroup {
  parent: Category;
  children: Category[];
}

interface SaveResult {
  id: number;
  failed: number; // image requests that failed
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
  private auth = inject(AuthService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private destroyRef = inject(DestroyRef);

  readonly maxImages = MAX_IMAGES;
  readonly titleMax = 200;
  readonly descriptionMax = 500;

  /** /product/:id/edit → the id; /publish → null. */
  readonly editId = Number(this.route.snapshot.paramMap.get('id')) || null;
  readonly isEdit = this.editId !== null;

  categories = signal<Category[]>([]);
  cities = signal<City[]>([]);
  images = signal<ImageItem[]>([]);
  imageError = signal<string | null>(null);
  dragging = signal(false);
  submitting = signal(false);
  generalError = signal<string | null>(null);
  /** Product saved, but some image requests failed (shown on the edit page). */
  imageWarning = signal<string | null>(null);
  loadingProduct = signal(this.isEdit);
  loadFailed = signal(false);

  /** The product as loaded from the server (edit mode), to find what changed. */
  private original: Product | null = null;
  /** Existing images the user removed: deleted on the server only when saving. */
  private removedImageIds: number[] = [];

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
    is_available: [true],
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

    if (this.editId) this.loadProduct(this.editId);

    // Arriving from /publish after a partial image failure (see submit()).
    const failed = this.router.currentNavigation()?.extras.state?.['imageFailures'];
    if (typeof failed === 'number' && failed > 0) this.imageWarning.set(imageWarningText(failed));
  }

  // ---------- Edit mode: load the product ----------

  private loadProduct(id: number): void {
    this.productService
      .getProduct(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (product) => {
          // Only the seller may edit (someone could type the URL by hand).
          if (product.seller.id !== this.auth.currentUser()?.id) {
            this.router.navigate(['/product', id]);
            return;
          }

          this.original = product;
          this.form.patchValue({
            title: product.title,
            description: product.description,
            price: Number(product.price),
            category_id: product.category?.id ?? null,
            city_id: product.city?.id ?? null,
            is_available: product.is_available,
          });
          this.images.set(
            [...product.images]
              .sort((a, b) => a.position - b.position)
              .map((img): ImageItem => ({
                kind: 'existing',
                id: img.id,
                url: img.image,
                position: img.position,
              })),
          );
          this.loadingProduct.set(false);
        },
        error: (err: HttpErrorResponse) => {
          this.loadingProduct.set(false);
          this.loadFailed.set(true);
          this.generalError.set(err.status === 404 ? 'الإعلان غير موجود' : 'تعذّر تحميل الإعلان');
        },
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

    const added = valid
      .slice(0, room)
      .map((file): ImageItem => ({ kind: 'new', file, url: URL.createObjectURL(file) }));
    this.images.update((list) => [...list, ...added]);
  }

  removeImage(index: number): void {
    const img = this.images()[index];
    if (img.kind === 'new') URL.revokeObjectURL(img.url);
    else this.removedImageIds.push(img.id);
    this.images.update((list) => list.filter((_, i) => i !== index));
  }

  makeCover(index: number): void {
    this.images.update((list) => [list[index], ...list.filter((_, i) => i !== index)]);
  }

  ngOnDestroy(): void {
    this.images().forEach((img) => {
      if (img.kind === 'new') URL.revokeObjectURL(img.url);
    });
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
    this.imageWarning.set(null);

    const v = this.form.getRawValue();
    const payload: ProductPayload = {
      title: v.title.trim(),
      description: v.description.trim(),
      price: v.price!,
      category_id: v.category_id!,
      city_id: v.city_id!,
      is_available: v.is_available,
    };

    const save$ = this.editId ? this.saveEdit(this.editId, payload) : this.saveNew(payload);

    save$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: ({ id, failed }) => {
        if (!failed) {
          this.router.navigate(['/product', id]);
          return;
        }
        // Saved, but some images failed: keep the user on the edit form with a warning.
        if (this.isEdit) {
          this.submitting.set(false);
          this.removedImageIds = [];
          this.imageWarning.set(imageWarningText(failed));
          this.loadingProduct.set(true);
          this.loadProduct(id); // the server state is the truth now
        } else {
          this.router.navigate(['/product', id, 'edit'], {
            replaceUrl: true,
            state: { imageFailures: failed },
          });
        }
      },
      error: (err: HttpErrorResponse) => {
        this.submitting.set(false);
        this.generalError.set(this.messageFor(err));
      },
    });
  }

  /** Create mode: create the product, then upload its images. */
  private saveNew(payload: ProductPayload): Observable<SaveResult> {
    return this.productService.createProduct(payload).pipe(
      switchMap((product) =>
        this.runImageRequests(product.id).pipe(map((failed) => ({ id: product.id, failed }))),
      ),
    );
  }

  /** Edit mode: PATCH only the changed fields, then sync the images. */
  private saveEdit(id: number, payload: ProductPayload): Observable<SaveResult> {
    const changes = this.changedFields(payload);
    const update$: Observable<unknown> = Object.keys(changes).length
      ? this.productService.updateProduct(id, changes)   // Observable<Product>
      : of(null);                                        // Observable<null>
    return update$.pipe(
      switchMap(() => this.runImageRequests(id)),
      map((failed) => ({ id, failed })),
    );
  }

  private changedFields(p: ProductPayload): Partial<ProductPayload> {
    const o = this.original!;
    const changes: Partial<ProductPayload> = {};
    if (p.title !== o.title) changes.title = p.title;
    if (p.description !== o.description) changes.description = p.description;
    if (Number(p.price) !== Number(o.price)) changes.price = p.price;
    if (p.category_id !== o.category?.id) changes.category_id = p.category_id;
    if (p.city_id !== o.city?.id) changes.city_id = p.city_id;
    if (p.is_available !== o.is_available) changes.is_available = p.is_available;
    return changes;
  }

  /**
   * All image requests, in parallel: delete removed images, upload new files,
   * and move existing images whose position changed. Emits how many failed.
   */
  private runImageRequests(productId: number): Observable<number> {
    const deletes = this.removedImageIds.map((id) => this.productService.deleteImage(id));

    const uploadsAndMoves = this.images().flatMap((img, position) => {
      if (img.kind === 'new') {
        return [this.productService.uploadImage(productId, img.file, position)];
      }
      if (img.position !== position) {
        return [this.productService.updateImagePosition(img.id, position)];
      }
      return []; // existing image, same place: nothing to do
    });

    const requests: Observable<unknown>[] = [...deletes, ...uploadsAndMoves];
    if (requests.length === 0) return of(0); // forkJoin([]) would complete without emitting

    return forkJoin(
      requests.map((request$) =>
        request$.pipe(
          map(() => true),
          catchError(() => of(false)), // one failed request must not cancel the others
        ),
      ),
    ).pipe(map((results) => results.filter((ok) => !ok).length));
  }

  private messageFor(err: HttpErrorResponse): string {
    if (err.status === 0) return 'تعذّر الاتصال بالخادم، تحقق من الاتصال';
    if (err.status === 401) return 'انتهت الجلسة، سجّل الدخول مجددًا';
    if (err.status === 403) return 'لا يمكنك تعديل هذا الإعلان';
    if (err.status === 400) {
      // First DRF field message, e.g. {"price": ["..."]}; generic text as fallback.
      const first = Object.values(toFieldErrors(err))[0];
      return first ?? 'تحقق من البيانات المدخلة';
    }
    return 'حدث خطأ، حاول مرة أخرى';
  }

  isInvalid(name: PublishField): boolean {
    const c = this.form.controls[name];
    return c.invalid && c.touched;
  }
}

/** Warning shown when the product was saved but some image requests failed. */
function imageWarningText(failed: number): string {
  return `تم حفظ الإعلان، لكن فشل رفع ${failed} صورة. يمكنك إعادة المحاولة من صفحة التعديل.`;
}
