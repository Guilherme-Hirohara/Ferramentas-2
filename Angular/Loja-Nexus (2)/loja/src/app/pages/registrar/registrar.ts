import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputText } from "primeng/inputtext";
import { LoginService } from '../../services/login.service';
import { MessageService } from 'primeng/api';
import { Button } from "primeng/button";


@Component({
  selector: 'app-registrar',
  imports: [InputText, ReactiveFormsModule, Button],
  templateUrl: './registrar.html',
  styleUrl: './registrar.scss',
})
export class Registrar {
  protected formControl = inject(NonNullableFormBuilder);
  protected loginService = inject(LoginService);
  protected mensagem = inject(MessageService);  
  protected form = this.formControl.group({
    email: ['', [Validators.required]], 
    password: ['', Validators.required], 
    passwordConfirm: ['', [Validators.required]]
  });  

  protected async registrar(){
    const user = {
      email: this.form.controls.email.value, 
      password: this.form.controls.password.value
    }

    if(this.form.controls.password !== this.form.controls.passwordConfirm){
      this.mensagem.add({severity: 'error', summary: 'Erro', detail: 'Senha de confirmação incorreta'});
    }
    if(this.form.invalid){
      this.mensagem.add({severity: 'error', summary:'Erro', detail: 'Campo incompleto'})
    }
    try{
      (await this.loginService.realizarRegistro(user)).subscribe({
        next: () => {
          this.mensagem.add({severity: 'success', summary: 'Registrado', detail: 'Usuário Registrado'})
          this.form.reset(); 
        }
      }); 
    }catch(e){
      this.mensagem.add({severity: 'error', summary: 'Erro', detail: 'Usuário sem acesso'});
    }
  }
}
