package br.edu.ifsp.pep.gestao.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import br.edu.ifsp.pep.gestao.domain.venda.Venda;

import java.util.List;


public interface VendaRepository extends JpaRepository<Venda, Long>{
    
}
