import { Routes } from '@angular/router';
import { Pagina } from './pagina/pagina';

export const routes: Routes = [

    {
        path: 'pagina', 
        loadComponent: () => import('./pagina/pagina').then(p => p.Pagina)
    }
];
