import { HttpClient } from '@angular/common/http';
import { inject, Inject, Injectable } from '@angular/core';
import { Post } from '../models/post.model';

@Injectable({
  providedIn: 'root',
})
export class Api {

  private http = inject(HttpClient); 
  public readonly urlBase = "https://jsonplaceholder.typicode.com";
  public obterPost(){
    return this.http.get<Post[]>(`${this.urlBase}/posts`); 
  } //retorna um observable de objeto 
    //

  //Toda requisição que faremos será assíncrona 

}
