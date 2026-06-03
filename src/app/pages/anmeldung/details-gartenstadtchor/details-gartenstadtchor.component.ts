import { Component, input } from '@angular/core';

@Component({
  selector: '[app-details-gartenstadtchor]',
  templateUrl: './details-gartenstadtchor.component.html',
  styleUrl: './details-gartenstadtchor.component.css',
  standalone: true,
  imports: []
})
export class DetailsGartenstadtchorComponent {
  showLink = input<boolean>(true);
}
