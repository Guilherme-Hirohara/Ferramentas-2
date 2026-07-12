import { Component, inject, OnInit, signal } from '@angular/core';
import { TableModule } from 'primeng/table'
import { TarefaService } from '../../service/tarefa';
import { Tarefa } from '../../interface/tarefa';
import { DatePipe} from '@angular/common';
import { Button } from "primeng/button";
@Component({
  selector: 'app-lista',
  imports: [TableModule, DatePipe, Button],
  templateUrl: './lista.html',
  styleUrl: './lista.scss',
})
export class Lista implements OnInit{
  protected tarefaService = inject(TarefaService); 
  protected itemTarefa = signal<Tarefa[]>([]);
  protected tarefaSelecionada!: Tarefa; 
  ngOnInit(){
    this.tarefaService.getTarefa().subscribe({
      next: (v) => {
        this.itemTarefa.set(v); 
      }
    })
  }

  protected remover(id: number){
    this.tarefaService.removerTarefa(id).subscribe({
      next: () => {
        this.ngOnInit(); 
      },
      error: () => {
        console.error('Erro ao remover'); 
      }
    }); 
  }
}
