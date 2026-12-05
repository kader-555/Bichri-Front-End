import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Hero texts. Exported so the promo carousel's Bichri slide reuses the same wording. */
export const HERO_TEXT = {
  badge: 'تعرّف على البائع قبل الشراء',
  description: `بيشري منصة تجمع البائعين والمشترين في مكان واحد، لتجعل البيع والشراء أسهل وأسرع وأكثر تنظيماً.
اعرض منتجك بالصور والسعر والتفاصيل، أو ابحث عمّا تحتاجه وصفِّ النتائج حسب الفئة والسعر والمدينة، ثم اطّلع على تقييمات البائع قبل أن تقرّر.`,
  trustTitle: 'اعرف البائع قبل أن تشتري',
  trustText: 'اطّلع على تقييمات البائع وتاريخ انضمامه وباقي إعلاناته، واتّبع نصائح الأمان في كل عملية.',
} as const;

@Component({
  selector: 'app-hero',
  imports: [RouterLink],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css',
})
export class HeroComponent {
  public hero_content = HERO_TEXT;

  /** Moves the glow and the dotted grid to the cursor (read by the CSS as --mx / --my). */
  spotlight(event: PointerEvent): void {
    const element = event.currentTarget as HTMLElement;
    const box = element.getBoundingClientRect();
    element.style.setProperty('--mx', `${event.clientX - box.left}px`);
    element.style.setProperty('--my', `${event.clientY - box.top}px`);
  }
}
