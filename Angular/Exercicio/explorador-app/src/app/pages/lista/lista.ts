import { Component, inject, signal } from '@angular/core';
import { PrincipalModel } from '../../model/principal.model';
import { Api } from '../../services/api';
import { take } from 'rxjs';
import { JsonPipe } from '@angular/common';
import { PersonagemModel } from '../../model/personagem.model';
import { LocalModel } from '../../model/local.model';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-lista',
  imports: [JsonPipe, RouterLink],
  templateUrl: './lista.html',
  styleUrl: './lista.css',
})
export class Lista {
  protected resultado = signal<PersonagemModel[]>([]); 
  protected services = inject(Api); 
  protected router = inject(Router);

  constructor(){
    this.services.obterJson().pipe(take(1)).subscribe({
      next: (result: any) => {
        this.resultado.set(result.results);
        console.log(this.resultado); 
      }
    })
  }

  protected redirecionar(index: number){
    this.router.navigate([`detalhes/${index}`])
  }

}
