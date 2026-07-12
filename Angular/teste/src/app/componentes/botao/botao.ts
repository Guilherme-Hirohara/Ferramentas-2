import { Component, input, Input } from '@angular/core';

@Component({
  selector: 'app-botao',
  imports: [],
  templateUrl: './botao.html',
  styleUrl: './botao.css',
})
export class Botao {

  //Tem que dizer que esse titulo vai ser uma entrada de dados 
  //@Input()
  //public titulo = ""; //Deve ser public porque outros componentes pode alterar estes  

  //Tem outra forma 
  public titulo = input(""); //Isso é um signal -> verpa na proxima aula é a mais moderna e será a preferencial  
}
