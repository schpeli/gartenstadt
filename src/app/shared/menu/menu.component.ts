import { Component, Input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatListModule } from '@angular/material/list';

export interface MenuItem {
  routerLink: string;
  name: string;
  scrollTo?: string;
}

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css'],
  standalone: true,
  imports: [MatListModule, RouterLink, RouterLinkActive]
})
export class MenuComponent {
  @Input() menuItems: MenuItem[] = [];
  @Input() direction: 'horizontal' | 'vertical' = 'horizontal';
}
