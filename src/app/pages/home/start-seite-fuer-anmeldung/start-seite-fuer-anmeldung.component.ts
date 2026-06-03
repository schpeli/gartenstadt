import { Component } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { RouterLink } from '@angular/router';
import { DetailsKinderchorComponent } from '../../anmeldung/details-kinderchor/details-kinderchor.component';
import { DetailsGartenstadtchorComponent } from '../../anmeldung/details-gartenstadtchor/details-gartenstadtchor.component';

@Component({
  selector: 'app-start-seite-fuer-anmeldung',
  templateUrl: './start-seite-fuer-anmeldung.component.html',
  styleUrls: ['./start-seite-fuer-anmeldung.component.css'],
  standalone: true,
  imports: [RouterLink, DetailsKinderchorComponent, DetailsGartenstadtchorComponent]
})
export class StartSeiteFuerAnmeldungComponent {
  protected readonly environment = environment;
}
