import { Component, inject, OnInit, signal } from '@angular/core';
import {TableModule} from 'primeng/table'
import { VendaService } from '../../services/venda.service';
import { AsyncPipe, DatePipe, JsonPipe } from '@angular/common';
import { InputText } from "primeng/inputtext";
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { Venda } from '../../model/venda.model';
import { Button } from "primeng/button";

@Component({
  selector: 'app-vendas-list',
  imports: [AsyncPipe, TableModule, DatePipe, InputText, IconFieldModule, InputIconModule, InputTextModule, Button],
  templateUrl: './vendas-list.html',
  styleUrl: './vendas-list.scss',
})
export class VendasList{
  //USADO NORMALMENTE -> protected vendas$ = new Observable<Venda[]>()
  private vendaService = inject(VendaService); 
  protected vendas$ = this.vendaService.obterVendas(); //Carrega todas as vendas, para testes tudo bem, porém não é bom pois pode trazer problemas   
  protected vendaSelecionada!: Venda;  
  constructor(){
    
  }

  mostrarProduto(){
    console.log(this.vendaSelecionada); 
  }
}
