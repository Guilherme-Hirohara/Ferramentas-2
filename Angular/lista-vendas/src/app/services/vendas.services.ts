import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Vendas } from '../interface/vendas.model';




@Injectable({
  providedIn: 'root',
})
export class VendasServices {

  private http = inject(HttpClient)

  private url = `${environment.api}/vendas`

  public obterTodas(){
    return this.http.get<Vendas[]>(this.url); 
  }
}
