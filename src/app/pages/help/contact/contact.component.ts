import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FaqListComponent } from '../faq-list/faq-list.component';
import type { FaqItem } from '../help-content';

@Component({
  selector: 'app-help-contact',
  imports: [RouterLink, FaqListComponent],
  templateUrl: './contact.component.html',
  styleUrl: '../help-page.css',
})
export class ContactComponent {
  // TODO: replace the placeholder texts with the real contact channels (email, phone, social links).
  readonly channels = [
    { icon: 'bi-envelope', title: 'البريد الإلكتروني', text: 'سنضيف عنوان البريد الرسمي قريبًا.' },
    { icon: 'bi-whatsapp', title: 'واتساب', text: 'سنضيف رقم التواصل قريبًا.' },
    { icon: 'bi-clock', title: 'أوقات الرد', text: 'نردّ على الرسائل خلال أيام العمل في أسرع وقت ممكن.' },
  ];

  readonly questions: FaqItem[] = [
    {
      question: 'ما المعلومات التي أرسلها عند التواصل؟',
      answer: 'اذكر اسم المستخدم، ووصفًا مختصرًا للمشكلة، ورابط الإعلان إن وُجد، ولقطة شاشة إن أمكن.',
    },
    {
      question: 'كيف أبلّغ عن إعلان مخالف؟',
      answer: 'أرسل لنا رابط الإعلان وسبب البلاغ، وسنراجعه ونتّخذ الإجراء المناسب.',
    },
  ];
}
