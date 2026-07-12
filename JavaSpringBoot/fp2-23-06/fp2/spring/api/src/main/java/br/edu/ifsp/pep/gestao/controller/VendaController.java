package br.edu.ifsp.pep.gestao.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import br.edu.ifsp.pep.gestao.domain.venda.Venda;
import br.edu.ifsp.pep.gestao.domain.venda.VendaDTO;
import br.edu.ifsp.pep.gestao.repository.VendaRepository;
import jakarta.validation.Valid;

@RestController
@RequestMapping("vendas")
public class VendaController {
    
    private final VendaRepository vendaRepository;


    public VendaController(VendaRepository vendaRepository){
        this.vendaRepository = vendaRepository; 
    }

    @PostMapping("/register")
    public Venda registrar(@Valid @RequestBody VendaDTO vendaDTO){
        Venda venda = new Venda(); 
        venda.setNome(vendaDTO.nome());
        venda.setPreco(vendaDTO.preco());
        return vendaRepository.save(venda); 
    }

    @GetMapping
    public List<Venda> retornarVendas(){
        return vendaRepository.findAll(); 
    }

    @GetMapping("/{id}")
    public ResponseEntity<Venda> obterPeloId(@PathVariable Long id){
        return vendaRepository.findById(id).map(venda -> ResponseEntity.ok().body(venda)).orElse(ResponseEntity.notFound().build()); 
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletarVenda(@PathVariable Long id){
        return vendaRepository.findById(id).map(
            __ -> {
                vendaRepository.deleteById(id);
                return ResponseEntity.noContent().<Void>build(); 
            }
        ).orElse(
            ResponseEntity.notFound().build()
        ); 
    }    
    
    @PutMapping("/{id}")
    public ResponseEntity<Venda> alterar(@Valid @RequestBody VendaDTO vendaDTO, @PathVariable Long id){
        return vendaRepository.findById(id).map(venda -> {
            venda.setNome(vendaDTO.nome());
            venda.setPreco(vendaDTO.preco());
            var vendaAtualizado = vendaRepository.save(venda);
            return ResponseEntity.ok().body(vendaAtualizado); 
        }).orElse(
            ResponseEntity.notFound().build()
        );   
    }   
}
