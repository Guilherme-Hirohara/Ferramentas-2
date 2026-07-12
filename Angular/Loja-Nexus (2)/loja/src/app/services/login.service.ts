import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  private url = `${environment.api}`; 
  private token: string | null = null; 
  private http = inject(HttpClient); 

  public async obterToken(user: {email: string, password: string}){
    this.token = await firstValueFrom(this.http.post<any>(`${this.url}/login`, user))
  }

  public async realizarRegistro(user: {email: string, password: string}){
    return await this.http.post<any>(`${this.url}/register`, user); 
  }

  public getToken(){
    return this.token; 
  }
}
