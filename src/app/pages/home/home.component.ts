import { Component } from '@angular/core';
import { StartSeiteNachAnlassComponent } from './start-seite-nach-anlass/start-seite-nach-anlass.component';
import {MatTooltip} from "@angular/material/tooltip";

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  standalone: true,
  imports: [StartSeiteNachAnlassComponent, MatTooltip]
})
export class HomeComponent {}
