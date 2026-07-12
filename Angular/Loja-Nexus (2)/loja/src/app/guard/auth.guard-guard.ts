import { Component, inject, Injectable } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivate,
  GuardResult,
  MaybeAsync,
  Router,
  RouterStateSnapshot,
} from '@angular/router';
import { LoginService } from '../services/login.service';
import { MessageService } from 'primeng/api';

@Injectable({
  providedIn: 'root',
}) 

export class AuthGuardGuard implements CanActivate {
  private loginService = inject(LoginService); 
  private router = inject(Router); 
  private message = inject(MessageService); 
  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): MaybeAsync<GuardResult> {
    if(this.loginService.getToken()){
      return true
    }
    else{
      this.router.navigate(['/login']); 
      this.message.add({severity: 'error', summary:'Erro', detail: 'Usuário sem acesso'}); 
      return false 
    }
  }
}
