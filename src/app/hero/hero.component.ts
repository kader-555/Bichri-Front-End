import { Component } from '@angular/core';

/** Hero texts. Exported so the promo carousel's Bichri slide reuses the same wording. */
export const HERO_TEXT = {
  title: 'بع و اشتري بثقة مع بيــــشري',
  badge: 'شراء آمن عبر بيشري',
  description: `بيشري منصة تجمع البائعين والمشترين في مكان واحد، لتجعل البيع والشراء أسهل وأسرع وأكثر تنظيماً.
اعرض منتجك بالصور والسعر والتفاصيل، أو ابحث عمّا تحتاجه وصفِّ النتائج حسب الفئة والسعر والمدينة، ثم قدّم طلبك مباشرة عبر المنصة.`,
  trustTitle: 'اشترِ عبر بيشري، وأموالك في أمان',
  trustText: 'تتم عملية الشراء بالكامل من خلال المنصة، دون الحاجة للتعامل المباشر مع البائع.',
} as const;

@Component({
  selector: 'hero',
  imports: [],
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
