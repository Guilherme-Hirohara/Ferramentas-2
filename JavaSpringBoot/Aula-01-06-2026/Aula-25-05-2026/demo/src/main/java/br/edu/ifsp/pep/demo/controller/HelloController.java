package br.edu.ifsp.pep.demo.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.GetMapping;



@RestController //Faz o controle das requisições 
@RequestMapping("/hello") //normalmente colocado no plural. E isso é colocado o nome do nosso endpoint 
public class HelloController {
    

    //GET http://localhost:8080/hello
    @GetMapping
    public String getHello() {
        return "Hello";
    }
    
}
