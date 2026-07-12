import { Component, inject, input, output } from '@angular/core';
import { TableModule } from 'primeng/table'
import { Produto } from '../../interface/produto';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { Button } from "primeng/button";
import { LojaService } from '../../services/loja.service';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
@Component({
  selector: 'app-table-vendas',
  imports: [TableModule, IconFieldModule, InputIconModule, InputTextModule, Button, ToastModule],
  providers: [MessageService],
  templateUrl: './table-vendas.html',
  styleUrl: './table-vendas.scss',
})
export class TableVendas {
  public itemVendas = input.required<Produto[]>(); 
  protected produtoSelecionado?: Produto; 
  protected lojaService = inject(LojaService); 
  protected executar = output<number>();
  protected message = inject(MessageService); 

  public excluirItem(){
    const produto = this.produtoSelecionado; 
    if(!produto){
      this.message.add({severity: 'error', summary:'Erro ao deletar', detail: 'Produto não selecionado'})
    }
    else{
      this.message.add({severity: 'success', summary:'Produto deletado com sucesso', detail: `Produto: ${produto!.nome}`})
      this.executar.emit(produto!.id); 
      this.produtoSelecionado = undefined;  
    }
  }

   
}
