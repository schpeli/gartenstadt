import { Component, input } from '@angular/core';

@Component({
  selector: '[app-details-kinderchor]',
  templateUrl: './details-kinderchor.component.html',
  styleUrl: './details-kinderchor.component.css',
  standalone: true,
  imports: []
})
export class DetailsKinderchorComponent {
  showLink = input<boolean>(true);
}
