import { Component,Input } from '@angular/core';
import { UserProfileComponent } from './user-profile/user-profile.component';
import { Product } from '../../models';

@Component({
  selector: 'app-content',
  imports: [UserProfileComponent],
  templateUrl: './content.component.html',
  styleUrl: './content.component.css',
})
export class ContentComponent {
    @Input({ required : true}) product!: Product;
}
