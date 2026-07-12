import { ItemsModel } from "./items.model";

export interface Vendas{
    codigo: number, 
    data: Date, 
    cliente: string, 
    id: string, 
    itens: ItemsModel[]
}
