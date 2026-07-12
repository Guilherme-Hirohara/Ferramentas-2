import { Item } from "./item.model";

export interface Venda {
    codigo: number, 
    data: string, 
    cliente: string, 
    itens: Item[]
}
