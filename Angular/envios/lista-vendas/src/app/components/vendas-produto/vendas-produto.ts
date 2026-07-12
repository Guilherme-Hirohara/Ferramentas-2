import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ItemsModel } from '../../interface/items.model';

@Component({
  selector: 'app-vendas-produto',
  imports: [],
  templateUrl: './vendas-produto.html',
  styleUrl: './vendas-produto.css',
})
export class VendasProduto{
  protected router = inject(ActivatedRoute)
  protected id: number = -1 
  constructor(){
    this.router.params.subscribe({
      next: (param) => {
        this.id = param['id']; 

        console.log(this.id)
      }
    })
  }
  
}
