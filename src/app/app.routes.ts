import { Routes } from '@angular/router';
import { Overveiw } from './project/overview/overveiw';
import { X } from '@angular/cdk/keycodes';

export const routes: Routes = [
  { path: '', redirectTo: 'Overveiw', pathMatch: 'full' },

  {
    path: 'Overveiw',
    loadComponent: () => import('./project/overview/overveiw').then((c) => c.Overveiw),
    title: 'Overveiw',
  },
  {
    path: 'Markets',
    loadComponent: () => import('./project/markets/markets').then((c) => c.Markets),
    title: 'Markets',
  },
  {
    path: 'Crypto',
    loadComponent: () => import('./project/crypto/crypto').then((c) => c.Crypto),
    title: 'Crypto',
  },
  {
    path: 'Weather',
    loadComponent: () => import('./project/weather/weather').then((c) => c.Weather),
    title: 'Weather',
  },
  {
    path: 'News',
    loadComponent: () => import('./project/news/news').then((c) => c.News),
    title: 'News',
  },
];
