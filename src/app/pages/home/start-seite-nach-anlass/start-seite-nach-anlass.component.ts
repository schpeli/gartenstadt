import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatTooltipModule } from '@angular/material/tooltip';
import { DasOkComponent } from '../das-ok/das-ok.component';

@Component({
  selector: 'app-start-seite-nach-anlass',
  templateUrl: './start-seite-nach-anlass.component.html',
  styleUrls: ['./start-seite-nach-anlass.component.css'],
  standalone: true,
  imports: [RouterLink, MatTooltipModule, DasOkComponent]
})
export class StartSeiteNachAnlassComponent {}
