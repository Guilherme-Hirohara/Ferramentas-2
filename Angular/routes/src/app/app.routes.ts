import { Routes } from '@angular/router';


export const routes: Routes = [
    {
        path: 'page1', //Nome da URL
        loadComponent: () => import('./pages/page1/page1').then(p => p.Page1) //Para carregar quando necessário
        //component: Page1 //A classe da página ou componente, Problema -> isso é chamado toda vez independe se 
                                                                //Se está usando ou não o componente
    }, 
    {
        path: 'page2/:id', //A página 2 recebe um parametro
        loadComponent: () => import('./pages/page2/page2').then(p => p.Page2)
        // component: Page2
    }
];
