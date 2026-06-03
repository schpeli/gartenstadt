import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  selector: 'app-start-seite-vor-anlass',
  templateUrl: './start-seite-vor-anlass.component.html',
  styleUrls: ['./start-seite-vor-anlass.component.css'],
  standalone: true,
  imports: [RouterLink, MatTooltipModule]
})
export class StartSeiteVorAnlassComponent {}
