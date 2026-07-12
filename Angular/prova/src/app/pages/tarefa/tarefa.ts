import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms'
import { InputTextModule } from 'primeng/inputtext'
import { DatePickerModule, DatePicker } from 'primeng/datepicker';
import { SelectModule } from 'primeng/select';
import { RouterLink } from "@angular/router";
import { AutenticacaoService } from '../../service/autenticacao';
import { TarefaService } from '../../service/tarefa';
import { Button } from 'primeng/button';
@Component({
  selector: 'app-tarefa',
  imports: [ReactiveFormsModule, InputTextModule, DatePickerModule, DatePicker, SelectModule, RouterLink, Button],
  templateUrl: './tarefa.html',
  styleUrl: './tarefa.scss',
})
export class Tarefa {
  protected formBuilder = inject(NonNullableFormBuilder); 
  protected form = this.formBuilder.group({
    titulo: ['', [Validators.required, Validators.minLength(3)]], 
    descricao: ['', [Validators.required]], 
    prioridade: ['', [Validators.required]], 
    data: ['', [Validators.required]], 
  }); 
  protected autenticacaoService = inject(AutenticacaoService); 
  protected tarefaService = inject(TarefaService); 
  protected prioridade = [
    {nivel: 'Baixa'},
    {nivel: 'Média'}, 
    {nivel: 'Alta'} 
  ]
  

  protected realizarLogin(){
      this.autenticacaoService.realizarLogin(); 
  }
  
  protected adicionar(){
    console.log('adicionar'); 
    const tarefa = {
      titulo: this.form.controls.titulo.value, 
      descricao: this.form.controls.descricao.value, 
      prioridade: this.form.controls.prioridade.value, 
      data: this.form.controls.data.value
    }

    if(this.form.invalid){
      console.error("Formulario invalido");
    }else{
      this.tarefaService.adicionarTarefa(tarefa).subscribe({
        next: () => {
          console.log('Tarefa Adicionada'); 
          this.form.reset(); 
        }, 
        error: () => {
          console.error('Erro ao adicionar'); 
        }
      }); 
    }
     
  }
}
