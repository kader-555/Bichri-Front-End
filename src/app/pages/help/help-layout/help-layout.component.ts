import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { HELP_PAGES, LEGAL_PAGES } from '../help-content';

/** Help center shell: banner, side navigation and the current help page. */
@Component({
  selector: 'app-help-layout',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './help-layout.component.html',
  styleUrl: './help-layout.component.css',
})
export class HelpLayoutComponent {
  readonly pages = HELP_PAGES;
  readonly legalPages = LEGAL_PAGES;
}
