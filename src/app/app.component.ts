import { Component, inject } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet, RouterLink } from '@angular/router';
import { debounceTime, filter, fromEvent, map, merge, Observable, of } from 'rxjs';
import { AsyncPipe, NgClass } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MainMenuComponent } from './menus/main-menu/main-menu.component';
import { AnmeldenMenuComponent } from './menus/anmelden-menu/anmelden-menu.component';
import { FotoAlbumMenuComponent } from './menus/foto-album-menu/foto-album-menu.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    AsyncPipe,
    NgClass,
    MatIconModule,
    MatButtonModule,
    MainMenuComponent,
    AnmeldenMenuComponent,
    FotoAlbumMenuComponent,
  ]
})
export class AppComponent {
  private router = inject(Router);

  currentUrl$: Observable<string> = of('');
  mouse$ = merge(fromEvent(document, 'click'), fromEvent(document, 'mousemove'));
  isSideNavVisible = false;
  autoVisibleClass = 'auto-visible visible';

  constructor() {
    this.currentUrl$ = this.router.events.pipe(
      filter(e => e instanceof NavigationEnd),
      map(e => {
        const event = e as NavigationEnd;
        this.isSideNavVisible = false;
        return event.urlAfterRedirects;
      })
    );

    const show$ = this.mouse$.pipe(map(() => 'visible'));
    const hide$ = this.mouse$.pipe(map(() => 'hidden'), debounceTime(2000));
    merge(show$, hide$).subscribe(mode => {
      this.autoVisibleClass = 'auto-visible ' + mode;
    });
  }

  toggleSideNav() {
    this.isSideNavVisible = !this.isSideNavVisible;
  }
}
