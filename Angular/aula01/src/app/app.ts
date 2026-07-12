import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  
  protected titulo:string = "Aula"; 
  protected valor = 0; 
  protected nomes = ["Estela", "Elizabeth", "Luciana", "Neli"]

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
