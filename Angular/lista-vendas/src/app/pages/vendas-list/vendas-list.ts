import { Component, inject, input, signal, WritableSignal } from '@angular/core';
import { VendasServices } from '../../services/vendas.services';
import { take } from 'rxjs';
import { VendasTable } from "../../components/vendas-table/vendas-table";
import { Vendas } from '../../interface/vendas.model';

@Component({
  selector: 'app-vendas-list',
  imports: [VendasTable],
  templateUrl: './vendas-list.html',
  styleUrl: './vendas-list.css',
})
export class VendasList {

  private vendasService = inject(VendasServices);
  protected venda = signal<Vendas[]>([]); 


  constructor(){
    this.vendasService.obterTodas().pipe(take(1)).subscribe({
      next: (vendas) => {
       
        this.venda.set(vendas); 
      }
    })
  } 
}
