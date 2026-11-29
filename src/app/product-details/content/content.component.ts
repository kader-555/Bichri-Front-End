import { Component } from '@angular/core';
import { UserProfileComponent } from './user-profile/user-profile.component';
interface ProductContentExample {
  title : string ;
  description : string ; 
  isAvailable : boolean ; 
  city : string
}
@Component({
  selector: 'app-content',
  imports: [UserProfileComponent],
  templateUrl: './content.component.html',
  styleUrl: './content.component.css',
})
export class ContentComponent {
  productContent : ProductContentExample = {
    title: 'سترة دراجات نارية جلدية',
    description:
      'المقاس: XL، اللون: أسود، الخامة: جلد صناعي، ' +
      'الأكمام: طويلة، الياقة: واقفة، الإغلاق: سحاب أمامي، ' +
      'الجيوب: جيبان جانبيان بسحاب، الموسم: الخريف والشتاء، ' +
      'الاستخدام: يومي ودراجات نارية، الحالة: جديد.',
    isAvailable: true,
    city : "صفاقس"
  }
}
