import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-signal',
  imports: [Signal, JsonPipe],
  templateUrl: './signal.html',
  styleUrl: './signal.css',
})
export class Signal {

  protected exemploCount = signal(0);
  
  protected exemploObj = signal({
    nome:"Ana", 
    idade:23, 
  }); 
  protected executar(){
    //Altera o valor do signal 
    // this.exemploCount.set(10); 

    //Altera o valor do signal a partir do valor atual
    //Vai ser utilizado quando queremos atualizar o valor do signal com o valor atual
    //é feito uma arrow function dentro do signal
    //Exemplo:
      //this.exemploCount
    this.exemploCount.update(atual => ++atual);
    
    this.exemploObj.set({
      nome:"Jose", 
      idade:40,
    }); 

    //Altera o valor utilizando o valor atual
    this.exemploObj.update(atual => {
      return{
        ...atual, //Espalhamento 
        nome: atual.nome.toUpperCase()
      }
    })

  }
  //O ruim disso aqui é que se chamar está função no html é feito a execução dele duas vezes, sendo ruim principalmente pelo seu desempenho. Então 
  //é necessário evitar este tipo de caso.
  protected testeFuncao(){
    console.log("Teste função")
    return "teste função"  
  }


}
