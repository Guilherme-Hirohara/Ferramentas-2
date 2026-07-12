import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path:"produtos/:id",
        loadComponent: () => import('./components/vendas-produto/vendas-produto').then(p => p.VendasProduto)
    },
    {
        path: "", 
        loadComponent: () => import('./pages/vendas-list/vendas-list').then(l => l.VendasList)
    }
];
