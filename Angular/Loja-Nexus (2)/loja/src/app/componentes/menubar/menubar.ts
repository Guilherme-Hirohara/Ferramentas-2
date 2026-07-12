import { Component, OnInit } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { MenubarModule } from 'primeng/menubar'
import { InputTextModule} from 'primeng/inputtext'
@Component({
  selector: 'app-menubar',
  imports: [MenubarModule, InputTextModule],
  templateUrl: './menubar.html',
  styleUrl: './menubar.scss',
})
export class Menubar implements OnInit{
  protected items: MenuItem[] | undefined; 

  ngOnInit(){ 
      this.items = [
        {
          label: 'Home', 
          icon: 'pi pi-home',
          routerLink: '/home'
        }, 
        {
          label: 'Lista de Produtos', 
          icon: 'pi pi-list', 
          routerLink: '/tabela'
        }, 
        {
          label: 'Login', 
          icon: 'pi pi-user', 
          routerLink: '/login'
        }, 
      ]
  }
}
