import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from "@angular/router";

@Component({
  selector: 'app-page2',
  imports: [RouterLink],
  templateUrl: './page2.html',
  styleUrl: './page2.css',
})
export class Page2 {

  private route = inject(ActivatedRoute);  //Deve usar esta função para carregar o parâmetro da página 
  constructor(){
    const id = this.route.snapshot.params['id'] //e colocar dessa forma 
    console.log(id); 
  } 
}
