import { CommonModule, JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import dados from '../pessoa.json'; 
import { Pessoa } from './modelos/pessoa.model';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, JsonPipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  
  protected titulo:string = "Aula"; 
  protected valor = 0; 
  protected nomes = ["Estela", "Elizabeth", "Luciana", "Neli"]
  protected pessoa: Pessoa = dados;



  constructor(){
    // console.log(this.pessoa.first_name);
    // console.log(this.pessoa.age); 
    // console.log(this.pessoa.address);

    // console.log(this.pessoa.address.city)
    // console.log(this.pessoa.address.state)

    // console.log(this.pessoa.phone_numbers[0].type)
    // console.log(this.pessoa.phone_numbers[1].type)
    console.log(this.pessoa)
  }

  protected getSubTitulo(){
    return "Novo Sub Titulo"; 
  }

  protected exibir(numero:number){
    console.log("Método exibir = "+numero); 
  }

  protected adicionar(){
    this.valor++; 
  }

  protected diminuir(){
    this.valor--; 
  }


  protected removerUltimo(){
    this.nomes.pop(); 
  }

  protected removerPrimeiro(){
    this.nomes.shift(); 
  }

  protected remover(index:number){
    this.nomes.splice(index, 1); 
  }

}
