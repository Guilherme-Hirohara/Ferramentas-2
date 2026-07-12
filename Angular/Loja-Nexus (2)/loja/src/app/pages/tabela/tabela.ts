import { Component, inject, OnInit, signal } from '@angular/core';
import { LojaService } from '../../services/loja.service';
import { Produto } from '../../interface/produto';
import { take } from 'rxjs';
import { TableVendas } from "../../componentes/table-vendas/table-vendas";
import { JsonPipe } from '@angular/common';


@Component({
  selector: 'app-tabela',
  imports: [TableVendas],
  templateUrl: './tabela.html',
  styleUrl: './tabela.scss',
})
export class Tabela implements OnInit{
  protected lojaService = inject(LojaService); 
  protected produto = signal<Produto[]>([])  


  ngOnInit(){
    this.lojaService.obterVendas().pipe(take(1)).subscribe({
      next: (v) => {
        this.produto.set(v); 
      }
    })
  }

  public deletar(index:number | undefined){
    this.lojaService.deleteService(index).subscribe({
      next: () => {
        this.ngOnInit(); 
      }
    })
  }
}
