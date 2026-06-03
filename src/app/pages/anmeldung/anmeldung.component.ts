import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormularLinksComponent } from './formular-links/formular-links.component';

@Component({
  selector: 'app-anmeldung',
  templateUrl: './anmeldung.component.html',
  styleUrls: ['./anmeldung.component.css'],
  standalone: true,
  imports: [FormularLinksComponent]
})
export class AnmeldungComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private fragment: any;

  ngOnInit() {
    this.route.fragment.subscribe((fragment: any) => {
      this.fragment = fragment;
      setTimeout(() => this.scroll(), 200);
    });
  }

  scroll(): void {
    try {
      if (this.fragment) {
        const element = document?.getElementById(this.fragment);
        if (!element) return;
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    } catch (e) {}
  }
}
