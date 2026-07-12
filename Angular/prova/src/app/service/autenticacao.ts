import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AutenticacaoService {
  protected login: boolean = false; 

  public realizarLogin(){
    if(this.login == false){
      this.login = true; 
    }else {
      this.login = false; 
    }
  }
  public getLogin(){
    return this.login; 
  }
}
