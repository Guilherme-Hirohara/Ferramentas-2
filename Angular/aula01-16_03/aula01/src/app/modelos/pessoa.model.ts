import { Endereco } from "./endereco.model";
import { Telefone } from "./telefone.model";

//Exportamos essa interface pessoa 
export interface Pessoa{ 
    first_name:string; //Mesmo que a gnt não atribui desta forma, a gente precisa realizar essa escrita para ficar igual ao .json, não tendo conflito 
    last_name:string; 
    age:number; 
    is_alive:boolean; 
    adress: Endereco; 
    phone_numbers: Telefone;
    children:[

    ]
}