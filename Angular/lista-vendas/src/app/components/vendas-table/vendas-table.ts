import { JsonPipe } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { Vendas } from '../../interface/vendas.model';
import { Router } from '@angular/router';
import { ItemsModel } from '../../interface/items.model';


@Component({
  selector: 'app-vendas-table',
  imports: [JsonPipe],
  templateUrl: './vendas-table.html',
  styleUrl: './vendas-table.css',
})
export class VendasTable {

  public vendas = input<Vendas[]>([]); 
  protected router = inject(Router);
  constructor(){
   console.log(this.vendas); 
  }

  protected calcularTotal(quantidade: number, preco: number){
    return (quantidade * preco).toFixed(2);
  }
  // protected redirecionar(item: ItemsModel[], index:number){
  //  this.router.navigate([`produtos/${index}`], {state: item})
  // }
}
