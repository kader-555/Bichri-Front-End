import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthModalService } from '../services/auth-modal.service';
import { HELP_PAGES, LEGAL_PAGES } from '../pages/help/help-content';

type FooterAction = 'login' | 'register';

interface FooterLink {
  label: string;
  route?: string;
  queryParams?: Record<string, string | number | null>;
  action?: FooterAction;
}

interface FooterGroup {
  title: string;
  links: FooterLink[];
}

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css',
})
export class FooterComponent {
  private authModal = inject(AuthModalService);

  readonly year = new Date().getFullYear();

  readonly footerGroups: FooterGroup[] = [
    {
      title: 'استكشف',
      links: [
        { label: 'تصفّح المنتجات', route: '/products' },
        { label: 'كل الفئات', route: '/products' },
        { label: 'انشر منتجك', route: '/publish' },
        // Newest first is the default ordering of /products.
        { label: 'أحدث المنتجات', route: '/products', queryParams: { ordering: null } },
      ],
    },
    {
      title: 'حسابي',
      links: [
        { label: 'تسجيل الدخول', action: 'login' },
        { label: 'إنشاء حساب', action: 'register' },
        { label: 'منتجاتي', route: '/my-products' },
        { label: 'مشترياتي', route: '/my-purchases' },
      ],
    },
    {
      title: 'مساعدة ومعلومات',
      links: HELP_PAGES.map((page) => ({ label: page.label, route: `/help/${page.path}` })),
    },
  ];

  /** Bottom row: terms and privacy. */
  readonly legalLinks: FooterLink[] = LEGAL_PAGES.map((page) => ({
    label: page.label,
    route: `/help/${page.path}`,
  }));

  onAction(action: FooterAction): void {
    this.authModal.open(action);
  }
}
