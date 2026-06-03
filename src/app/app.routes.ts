import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'home',
    loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'anmeldung',
    loadComponent: () => import('./pages/anmeldung/anmeldung.component').then(m => m.AnmeldungComponent)
  },
  {
    path: 'fotos',
    redirectTo: 'fotos/2025'
  },
  {
    path: 'fotos/:albumId',
    loadComponent: () => import('./pages/fotos/fotos.component').then(m => m.FotosComponent)
  },
  {
    path: 'sponsoren',
    loadComponent: () => import('./pages/sponsoren/sponsoren.component').then(m => m.SponsorenComponent)
  },
  {
    path: 'datenschutz',
    loadComponent: () => import('./pages/datenschutz/datenschutzerklaerung/datenschutzerklaerung.component').then(m => m.DatenschutzerklaerungComponent)
  },
  {
    path: 'impressum',
    loadComponent: () => import('./pages/datenschutz/impressum/impressum.component').then(m => m.ImpressumComponent)
  },
];
