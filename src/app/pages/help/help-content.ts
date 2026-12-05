/** Shared types and navigation for the help center (/help/...). */

export interface FaqItem {
  question: string;
  answer: string;
}

export interface HelpPageLink {
  /** Child path under /help. */
  path: string;
  label: string;
  /** bootstrap-icons class. */
  icon: string;
  description: string;
}

/** Order used by the side nav and the footer. */
export const HELP_PAGES: readonly HelpPageLink[] = [
  { path: 'about', label: 'من نحن', icon: 'bi-people', description: 'تعرّف على بيشري وفكرتها' },
  { path: 'how-it-works', label: 'كيف تعمل المنصة', icon: 'bi-diagram-3', description: 'خطوات البيع والشراء' },
  { path: 'faq', label: 'الأسئلة الشائعة', icon: 'bi-question-circle', description: 'إجابات سريعة لأسئلتك' },
  { path: 'safety-tips', label: 'نصائح للبيع والشراء بأمان', icon: 'bi-shield-check', description: 'تعامل بثقة وتجنّب الاحتيال' },
  { path: 'contact', label: 'تواصل معنا', icon: 'bi-chat-dots', description: 'نحن هنا للمساعدة' },
];

/** Legal pages: shown in the help side nav (own group) and in the footer bottom row. */
export const LEGAL_PAGES: readonly HelpPageLink[] = [
  { path: 'terms', label: 'الشروط والأحكام', icon: 'bi-file-earmark-text', description: 'قواعد استخدام المنصة' },
  { path: 'privacy', label: 'سياسة الخصوصية', icon: 'bi-lock', description: 'كيف نتعامل مع بياناتك' },
];

/** Shown on the legal pages until the final, reviewed text replaces the draft. */
export const LEGAL_LAST_UPDATED = '2026-12-05';
