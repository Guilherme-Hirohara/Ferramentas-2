import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PersonagemModel } from '../../model/personagem.model';
import { Api } from '../../services/api';
import { take } from 'rxjs';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-detalhes',
  imports: [JsonPipe],
  templateUrl: './detalhes.html',
  styleUrl: './detalhes.css',
})
export class Detalhes {

  protected router = inject(ActivatedRoute)
  protected id:number = -1;
  protected api = inject(Api)
  protected detalhes = signal<PersonagemModel|null>(null);  
  constructor(){
    this.router.params.subscribe({
      next: (param) => {
        this.id = param['id']; 
      }
    })

    this.obterDetalhes(); 
  }

  protected obterDetalhes(){
    this.api.obterDetalhes(this.id).pipe(take(1)).subscribe({
      next: (d) => {
        this.detalhes.set(d); 
        console.log(d);
      }
    })
  }
}
