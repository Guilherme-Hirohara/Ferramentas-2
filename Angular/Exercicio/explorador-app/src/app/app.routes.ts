import { Routes } from '@angular/router';

export const routes: Routes = [{
    path: "",
    loadComponent: () => import('./pages/lista/lista').then(l => l.Lista)
},
{
    path:"detalhes/:id",
    loadComponent: () => import('./pages/detalhes/detalhes').then(d => d.Detalhes)
}
];


