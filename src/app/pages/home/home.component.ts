import { Component } from '@angular/core';
import { StartSeiteNachAnlassComponent } from './start-seite-nach-anlass/start-seite-nach-anlass.component';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  standalone: true,
  imports: [StartSeiteNachAnlassComponent]
})
export class HomeComponent {}
