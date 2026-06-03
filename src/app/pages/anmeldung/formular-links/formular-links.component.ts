import { Component, inject } from '@angular/core';
import { map } from 'rxjs';
import { ActivatedRoute } from '@angular/router';
import { environment } from '../../../../environments/environment';
import { AsyncPipe } from '@angular/common';
import { DetailsKinderchorComponent } from '../details-kinderchor/details-kinderchor.component';
import { DetailsGartenstadtchorComponent } from '../details-gartenstadtchor/details-gartenstadtchor.component';

@Component({
  selector: 'app-formular-links',
  templateUrl: './formular-links.component.html',
  styleUrls: ['./formular-links.component.css'],
  standalone: true,
  imports: [AsyncPipe, DetailsKinderchorComponent, DetailsGartenstadtchorComponent]
})
export class FormularLinksComponent {
  private route = inject(ActivatedRoute);

  fragment$ = this.route.fragment.pipe(
    map((fragment: any) => fragment ? fragment : '')
  );

  protected readonly environment = environment;
}
