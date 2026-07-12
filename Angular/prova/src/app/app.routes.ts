import { Routes } from '@angular/router';
import { ListaGuard } from './guard/lista-guard';

export const routes: Routes = [
    {
        path: 'tarefa', 
        loadComponent: () => import('./pages/tarefa/tarefa').then(p => p.Tarefa), 
        canActivate: [ListaGuard]
    }, 
    {
        path: 'login', 
        loadComponent: () => import('./pages/login/login').then(p => p.Login)
    },
    {
        path: '', 
        redirectTo: '/login', 
        pathMatch: 'full' 
    },
    {
        path:'lista', 
        loadComponent: () => import('./pages/lista/lista').then(p => p.Lista), 
        canActivate: [ListaGuard]
    }
];
