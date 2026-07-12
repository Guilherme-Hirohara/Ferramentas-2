import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { Venda } from '../model/venda.model';

@Injectable({
  providedIn: 'root',
})
export class VendaService {
  private http = inject(HttpClient); 
  private url = `${environment.api}/vendas`

  public obterVendas(){
    return this.http.get<Venda[]>(this.url); 
  }
}
