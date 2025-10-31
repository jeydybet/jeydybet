import { Routes } from '@angular/router';
import { Header } from './components/header/header';
import { About } from './components/about/about';
import { Skills } from './components/skills/skills';
import { Contact } from './components/contact/contact';
import { Familia } from './components/familia/familia';
import { Amigos } from './components/amigos/amigos';
import { Paseitos } from './components/paseitos/paseitos'; // ✅ NUEVO IMPORT

export const routes: Routes = [
  { path: '', component: Header },
  { path: 'sobre-mi', component: About },
  { path: 'personas', component: Skills },
  { path: 'personas/familia', component: Familia },
  { path: 'personas/amigos', component: Amigos },
  { path: 'mi-contacto', component: Contact },
  { path: 'paseitos', component: Paseitos }, // ✅ NUEVA RUTA
  { path: '**', redirectTo: '', pathMatch: 'full' }
];
