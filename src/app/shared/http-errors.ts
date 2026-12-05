import type { HttpErrorResponse } from '@angular/common/http';

/** Field name → first server message for that field. */
export type FieldErrors = Record<string, string>;

/** DRF 400 body → first message of each field. */
export function toFieldErrors(err: HttpErrorResponse): FieldErrors {
  if (err.status !== 400 || !err.error || typeof err.error !== 'object') return {};
  const result: FieldErrors = {};
  for (const [field, value] of Object.entries(err.error as Record<string, unknown>)) {
    const message = Array.isArray(value) ? value[0] : value;
    if (typeof message === 'string') result[field] = message;
  }
  return result;
}
