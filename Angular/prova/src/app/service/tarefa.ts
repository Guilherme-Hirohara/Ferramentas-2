import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { HttpClient } from '@angular/common/http';
import { Tarefa } from '../interface/tarefa';


@Injectable({
  providedIn: 'root',
})
export class TarefaService {

  private url = `${environment.api}`; 
  private http = inject(HttpClient); 

  public getTarefa(){
    return this.http.get<Tarefa[]>(`${this.url}/tarefa`); 
  }

  public adicionarTarefa(tarefa: Tarefa){

    return this.http.post(`${this.url}/tarefa`, tarefa); 
  }

  public removerTarefa(id: number){
    return this.http.delete<any>(`${this.url}/tarefa/${id}`); 
  }
}
