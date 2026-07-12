package br.edu.ifsp.pep.demo.repositorio;

import org.springframework.data.jpa.repository.JpaRepository;

import br.edu.ifsp.pep.demo.model.Curso;
import java.util.List;


public interface CursoRepositorio extends JpaRepository<Curso, Long>{
    
    List<Curso> findByNomeContainingIgnoreCase(String nome);

    
}
