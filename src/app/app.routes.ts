import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Videojuegos } from './videojuegos/videojuegos';
import { Consolas } from './consolas/consolas';
import { Accesorios } from './accesorios/accesorios';
export const routes: Routes = 
[
{ path: '', component: Home },
{ path: 'videojuegos', component: Videojuegos },
{ path: 'consolas', component: Consolas},
{path: 'accesorios', component: Accesorios},
];

