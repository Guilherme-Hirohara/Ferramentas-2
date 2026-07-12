import { Component, inject, Signal, signal } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref, RouterLink, ActivatedRoute} from '@angular/router';
import { Api } from './services/api';
import { Post } from './models/post.model';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLinkWithHref, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  
  private api = inject(Api)
  //Chamar como signal e para inicializar uma classe 
  //é necessário a utilização do -> signal <Nome da classe>([])
  protected post = signal<Post[]>([]); 
  protected route = signal(ActivatedRoute); 
  

  constructor(){  
    this.obterPosts(); 
  }

  protected obterPosts(){
    this.api.obterPost().subscribe({
      //sucesso na requisição
      next: (posts) => {
        console.log(posts); 
        this.post.set(posts); 
      },
      //erro 
      error: () => {
      }
    })
  }

  
}
