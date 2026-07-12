import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { DividerModule } from 'primeng/divider';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { LoginService } from '../../services/login.service';
import { Toast } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { RouterLink } from "@angular/router";
@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, DividerModule, ButtonModule, InputTextModule, Toast, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  protected formReactive = inject(NonNullableFormBuilder);
  protected loginService = inject(LoginService); 
  protected message = inject(MessageService); 
  protected form = this.formReactive.group({
    email: ['', [Validators.required]], 
    password: ['', [Validators.required]]
  })                                   
  
  protected async realizarLogin(){
    const user = {
      email: this.form.controls.email.value,
      password: this.form.controls.password.value
    }

    try{
      await this.loginService.obterToken(user);
      this.message.add({severity: 'success', summary: 'Login Realizado', detail: 'Sucesso ao realizar o login'})
    }catch(e){
      this.message.add({severity: 'error', summary: 'Erro no Login', detail: 'Email ou Senha incorreta'})
    }
  }
}
