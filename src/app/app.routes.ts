import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { Portafolio } from './features/portafolio/portafolio';
import { Servicios } from './features/servicios/servicios';
import { Hobbies } from './features/hobbies/hobbies';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'portafolio', component: Portafolio },
  { path: 'servicios', component: Servicios },
  { path: 'hobbies', component: Hobbies },
  { path: '**', redirectTo: '' }
];
