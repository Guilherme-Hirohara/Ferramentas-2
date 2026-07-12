import { inject, Injectable } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivate,
  GuardResult,
  MaybeAsync,
  Router,
  RouterStateSnapshot,
} from '@angular/router';
import { AutenticacaoService } from '../service/autenticacao';

@Injectable({
  providedIn: 'root',
})
export class ListaGuard implements CanActivate {
  protected autenticacaoService = inject(AutenticacaoService); 
  protected router = inject(Router); 
  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): MaybeAsync<GuardResult> {
   
    if(this.autenticacaoService.getLogin()){
      return true; 
    }else{
      this.router.navigate(['/login']); 
      return false; 
    }
  }
}
