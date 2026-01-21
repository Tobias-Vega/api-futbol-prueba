import { Routes } from '@angular/router';
import { FootballPage } from './pages/football-page/football-page';

export const routes: Routes = [
  { path: '', component: FootballPage },
  { path: '**', redirectTo: '' }
];

