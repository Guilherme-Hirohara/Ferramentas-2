import { JsonPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Pessoa } from '../../modelos/pessoa.model';
import { PessoaService } from '../../services/pessoa.service';

@Component({
  selector: 'app-template-form',
  imports: [FormsModule], //Não esquecer de importar esta biblioteca 
  templateUrl: './template-form.html',
  styleUrl: './template-form.css',
})
export class TemplateForm {

  //Para criar uma variável ela precisa ser definida
  //podemos fazer protected pessoa !:Pessoa -> dizendo que a gnt vai definir mais pra frente 
  protected pessoa: Pessoa = new Pessoa();  //Definir as variaveis      

  private pessoaService = inject(PessoaService); 

  salvar(form: NgForm){
    console.log(form) //Isso irá retornar o valor do formulário colocado. Assim, podemos tratar os possíveis erros que o usuário digitou 
    if(form.invalid){
      console.log("Formulario invalido"); 
      return;
    } 

    this.pessoaService.adicionar(this.pessoa); 
    console.log(this.pessoaService.obterTodas());  
    this.pessoa = new Pessoa(); //é necessário pois, aquilo que você referênciou irá continuar sendo o mesmo valor
    form.reset() //Reseta o formulário voltando ao seu estado inicial   
  }

  
}
