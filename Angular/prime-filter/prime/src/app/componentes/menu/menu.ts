import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { MenuItem } from 'primeng/api';
import { AvatarModule } from 'primeng/avatar';
import { ButtonModule } from 'primeng/button';
import { MenubarModule } from 'primeng/menubar';

@Component({
  selector: 'app-menu',
  imports: [ButtonModule, MenubarModule, AvatarModule],
  templateUrl: './menu.html',
  styleUrl: './menu.scss',
})
export class Menu{
  protected items: MenuItem[] | undefined;
  protected router = inject(Router); 
  ngOnInit(){
    this.items = [
            {
                label: 'Home',
                icon: 'pi pi-home', 
                command: () => {
                    this.router.navigate(['/home']); 
                }
            },
            {
                label: 'Features',
                icon: 'pi pi-star'
            },
            {
                label: 'Vendas', 
                command: () => {
                    this.router.navigate(['/vendas']); 
                }
            },
            {
                label: 'Projects',
                icon: 'pi pi-search',
                items: [
                    {
                        label: 'Components',
                        icon: 'pi pi-bolt'
                    },
                    {
                        label: 'Blocks',
                        icon: 'pi pi-server'
                    },
                    {
                        label: 'UI Kit',
                        icon: 'pi pi-pencil'
                    },
                    {
                        label: 'Templates',
                        icon: 'pi pi-palette',
                        items: [
                            {
                                label: 'Apollo',
                                icon: 'pi pi-palette'
                            },
                            {
                                label: 'Ultima',
                                icon: 'pi pi-palette'
                            }
                        ]
                    }
                ]
            },
            {
                label: 'Contact',
                icon: 'pi pi-envelope'
            }
        ];
  }
}
