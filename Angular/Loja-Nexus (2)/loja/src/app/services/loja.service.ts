import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { HttpClient } from '@angular/common/http';
import { Produto } from '../interface/produto';

@Injectable({
  providedIn: 'root',
})
export class LojaService {
  private url = `${environment.api}`;
  private http = inject(HttpClient);
  
  public obterVendas(){
    return this.http.get<Produto[]>(`${this.url}/produtos`)
  }

  public deleteService(index: number | undefined){
    console.log("DeleteService")
    return this.http.delete(`${this.url}/produtos/${index}`); 
  }
}
