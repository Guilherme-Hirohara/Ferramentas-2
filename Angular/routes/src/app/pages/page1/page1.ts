import { Component, inject } from '@angular/core';
import { Router, RouterLink } from "@angular/router";

@Component({
  selector: 'app-page1',
  imports: [RouterLink], //Importar está biblioteca para funcionar
  templateUrl: './page1.html',
  styleUrl: './page1.css',
})
export class Page1 {

  private router = inject(Router); 

  protected redirecionar(){
    const pessoa = {
      nome: "Guilherme", 
      endereco: "Rua teste, 100"
    }
    this.router.navigate(['/page2/100'], {state: pessoa}); 
  }
}
