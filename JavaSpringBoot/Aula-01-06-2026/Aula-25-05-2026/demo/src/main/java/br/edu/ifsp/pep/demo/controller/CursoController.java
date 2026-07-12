package br.edu.ifsp.pep.demo.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import br.edu.ifsp.pep.demo.model.Curso;
import br.edu.ifsp.pep.demo.repositorio.CursoRepositorio;
import br.edu.ifsp.pep.dto.CursoDTO;

@RestController
@RequestMapping("/cursos")
public class CursoController {

    @Autowired//Pode-se usar além do autowired a implementação de um construtor

    private CursoRepositorio cursoRepositorio;

    @GetMapping
    public List<Curso> buscarTodos(){
        return cursoRepositorio.findAll();
    }

    //GET http://localhost:8080/cursos/1
    @GetMapping("/{id}")
    public ResponseEntity<Curso> obterPeloId(@PathVariable Long id){ //Caso for diferente deve-se colocar @PathVariable("id") Long identificador --> colocando o nome do parametro
        return cursoRepositorio.findById(id)
        .map(curso -> ResponseEntity.ok().body(curso))
        .orElse(ResponseEntity.notFound().build());
    }


    @GetMapping("/busca")
    public List<Curso> retornarListaCurso(@RequestParam("nome") String valor){
        return cursoRepositorio.findByNomeContainingIgnoreCase(valor);
    }

    @PostMapping
    @ResponseStatus(code = HttpStatus.CREATED) //201
    public Curso inserir(@RequestBody CursoDTO cursoDTO){
        Curso curso = new Curso(); 
        curso.setNome(cursoDTO.nome());
        return cursoRepositorio.save(curso); 
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> excluir(@PathVariable Long id){
        System.out.println("Id: " + id);
        
        return cursoRepositorio.findById(id).map( curso -> {
            cursoRepositorio.deleteById(id);
            return ResponseEntity.noContent().<Void>build();
        
        }).orElse(
            ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<Curso> alterar(@PathVariable Long id, @RequestBody CursoDTO cursoDTO){

        return cursoRepositorio.findById(id).map(
            curso -> {
                curso.setNome(cursoDTO.nome());
                var cursoAtualizado = cursoRepositorio.save(curso);
                return ResponseEntity.ok().body(cursoAtualizado); 
            }
        ).orElse(
            ResponseEntity.notFound().build()
        ); 
        
    }

}
// @GetMapping("/busca") //Este método faz a requisição de um atributo de um curso
//                         //Ou seja, um request
// public String teste (@RequestParam("nome") String valor){
//     return "Buscar por" + valor;
// }
