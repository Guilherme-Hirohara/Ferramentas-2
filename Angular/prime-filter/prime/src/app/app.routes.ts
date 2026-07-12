import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '', 
        redirectTo: "vendas", 
        pathMatch: 'full'
    },
    {
        path: 'vendas', 
        loadComponent: () => import('./pages/vendas-list/vendas-list').then(v => v.VendasList) 
    },
    {
        path: 'home', 
        loadComponent: () => import('./pages/home/home').then(h => h.Home)
    }
];
