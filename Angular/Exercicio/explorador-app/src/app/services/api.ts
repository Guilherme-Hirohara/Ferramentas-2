import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { PrincipalModel } from '../model/principal.model';
import { PersonagemModel } from '../model/personagem.model';

@Injectable({
  providedIn: 'root',
})
export class Api {
  protected url = "https://rickandmortyapi.com/api/character"
  protected http = inject(HttpClient); 

  public obterJson(){
    return this.http.get<PrincipalModel[]>(this.url);  
  }

  public obterDetalhes(index: string|number){
    return this.http.get<PersonagemModel>(`${this.url}/${index}`)
  }

}
