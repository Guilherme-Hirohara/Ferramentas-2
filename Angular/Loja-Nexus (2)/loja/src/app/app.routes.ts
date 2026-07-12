import { Routes } from '@angular/router';
import { AuthGuardGuard } from './guard/auth.guard-guard';

export const routes: Routes = [
    {
        path: 'tabela', 
        loadComponent: () => import('./pages/tabela/tabela').then(p => p.Tabela), 
        canActivate: [AuthGuardGuard]
    },
    {
        path: 'home', 
        loadComponent: () => import('./pages/home/home.page').then(p => p.HomePage)
    }, 
    {
        path: '', 
        redirectTo: 'home', 
        pathMatch: 'full'
    }, 
    {
        path: 'login', 
        loadComponent: () => import('./pages/login/login').then(p => p.Login) 
    }, 
    {
        path: 'registrar', 
        loadComponent: () => import('./pages/registrar/registrar').then(p => p.Registrar)
    }
];
