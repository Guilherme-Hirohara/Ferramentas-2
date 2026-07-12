package br.edu.ifsp.pep.gestao.domain.venda;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record VendaDTO(
    @Size(min=5, message = "O nome deve ter caracteres maior que 5")
    @NotBlank(message = "O nome é obrigatório")
    String nome, 
    float preco) 
    {
    
   
}
