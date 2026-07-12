import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { LoginService } from '../services/login.service';
import { MessageService } from 'primeng/api';

export const authInterceptorInterceptor: HttpInterceptorFn = (req, next) => {
  const loginService = inject(LoginService); 
  const token = loginService.getToken(); 
  const message = inject(MessageService); 

  if (req.url.includes('/login')) {
    return next(req); 
  }
  if(token){
    
     const authReq = req.clone({
      headers: req.headers.set('Authorization', `Bearer ${token}`)
    });
    return next(authReq); 
  }
  
  message.add({severity: 'error', summary: 'Erro', detail: 'Não possui autorização'})
  return next(req);
};
