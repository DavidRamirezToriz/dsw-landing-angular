import { Routes } from '@angular/router';
import { HomeComponent } from './screens/home/home';
import { PerfilComponent } from './screens/perfil/perfil';
import { DocumentacionComponent } from './screens/documentacion/documentacion';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'perfil', component: PerfilComponent },
  { path: 'documentacion', component: DocumentacionComponent },
  { path: '**', redirectTo: 'home' }
];
