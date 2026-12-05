/** Small focus helpers for modal dialogs (move focus in, keep Tab inside, give focus back). */

const FOCUSABLE = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

function focusables(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
    (el) => el.offsetParent !== null || el === container.ownerDocument.activeElement,
  );
}

/** Keeps Tab / Shift+Tab inside the container. Call it from the dialog's keydown handler. */
export function trapTab(event: KeyboardEvent, container: HTMLElement): void {
  if (event.key !== 'Tab') return;
  const items = focusables(container);
  if (items.length === 0) {
    event.preventDefault();
    return;
  }
  const first = items[0];
  const last = items[items.length - 1];
  const active = container.ownerDocument.activeElement;
  if (event.shiftKey && (active === first || !container.contains(active))) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && active === last) {
    event.preventDefault();
    first.focus();
  }
}

/**
 * Remembers the element that had focus before a dialog opened, moves focus into the
 * dialog, and gives it back when the dialog closes.
 */
export class DialogFocus {
  private previous: HTMLElement | null = null;

  constructor(private readonly document: Document) {}

  /** @param preferred selector of the element to focus first (falls back to the first focusable). */
  opened(dialog: HTMLElement, preferred?: string): void {
    const active = this.document.activeElement;
    if (!dialog.contains(active)) {
      this.previous = active instanceof HTMLElement ? active : null;
    }
    const target =
      (preferred ? dialog.querySelector<HTMLElement>(preferred) : null) ??
      focusables(dialog)[0] ??
      dialog;
    target.focus();
  }

  closed(): void {
    const previous = this.previous;
    this.previous = null;
    // The element may be gone (e.g. the header's login button after logging in).
    if (previous && previous.isConnected) previous.focus();
  }
}
