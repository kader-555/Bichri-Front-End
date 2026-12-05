import { Routes } from '@angular/router';
import { HelpLayoutComponent } from './help-layout/help-layout.component';
import { AboutComponent } from './about/about.component';
import { HowItWorksComponent } from './how-it-works/how-it-works.component';
import { FaqComponent } from './faq/faq.component';
import { SafetyTipsComponent } from './safety-tips/safety-tips.component';
import { ContactComponent } from './contact/contact.component';
import { TermsComponent } from './terms/terms.component';
import { PrivacyComponent } from './privacy/privacy.component';

/** Help center routes, lazy loaded under /help. */
export const HELP_ROUTES: Routes = [
  {
    path: '',
    component: HelpLayoutComponent,
    children: [
      { path: '', redirectTo: 'about', pathMatch: 'full' },
      { path: 'about', component: AboutComponent, title: 'من نحن | Bichri' },
      { path: 'how-it-works', component: HowItWorksComponent, title: 'كيف تعمل المنصة | Bichri' },
      { path: 'faq', component: FaqComponent, title: 'الأسئلة الشائعة | Bichri' },
      { path: 'safety-tips', component: SafetyTipsComponent, title: 'نصائح للبيع والشراء بأمان | Bichri' },
      { path: 'contact', component: ContactComponent, title: 'تواصل معنا | Bichri' },
      { path: 'terms', component: TermsComponent, title: 'الشروط والأحكام | Bichri' },
      { path: 'privacy', component: PrivacyComponent, title: 'سياسة الخصوصية | Bichri' },
    ],
  },
];
