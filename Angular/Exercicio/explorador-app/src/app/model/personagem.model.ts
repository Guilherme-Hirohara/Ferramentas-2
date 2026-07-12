import { LocalModel } from "./local.model";

export interface PersonagemModel {
        id: number, 
        name: string, 
        status: string,
        species: string, 
        type: string, 
        gender: string, 
        origin: LocalModel,
        location: LocalModel,
        image: string, 
        episode: string[], 
        url: string, 
        created: string
}
