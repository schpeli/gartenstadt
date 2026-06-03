import {Component} from '@angular/core';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-anmelden-menu',
  templateUrl: './anmelden-menu.component.html',
  styleUrls: ['./anmelden-menu.component.css'],
  standalone: true,
  imports: [RouterLink]
})
export class AnmeldenMenuComponent {}
