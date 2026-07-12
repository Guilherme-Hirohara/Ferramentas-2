import { Component, inject } from '@angular/core';
import { Button } from 'primeng/button';
import { AutenticacaoService } from '../../service/autenticacao';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-login',
  imports: [Button, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  protected autenticacaoService = inject(AutenticacaoService); 

  protected realizarLogin(){
    this.autenticacaoService.realizarLogin(); 
  }
}
