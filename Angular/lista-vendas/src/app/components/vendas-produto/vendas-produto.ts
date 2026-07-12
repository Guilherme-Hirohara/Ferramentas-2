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
  constructor(){
    this.router.paramMap.subscribe(params => {
      console.log(params);
    })
    
  }
  
}
