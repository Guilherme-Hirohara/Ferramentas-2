import { InfoModel } from "./info.model";
import { PersonagemModel } from "./personagem.model";

export interface PrincipalModel {
    results: PersonagemModel[], 
    info: InfoModel
}
