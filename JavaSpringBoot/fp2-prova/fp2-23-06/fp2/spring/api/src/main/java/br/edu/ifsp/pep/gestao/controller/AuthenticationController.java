package br.edu.ifsp.pep.gestao.controller;

import org.apache.catalina.connector.Response;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import br.edu.ifsp.pep.gestao.domain.user.AuthenticationDTO;
import br.edu.ifsp.pep.gestao.domain.user.RegisterDTO;
import br.edu.ifsp.pep.gestao.domain.user.User;
import br.edu.ifsp.pep.gestao.repository.UserRepository;
import jakarta.validation.Valid;

@RestController
@RequestMapping("auth")
public class AuthenticationController {

    @Autowired 
    private AuthenticationManager authenticationManager; 

    @Autowired
    private UserRepository userRepository; 

    @PostMapping("/login")  
    public ResponseEntity login(@RequestBody @Valid AuthenticationDTO authenticationDTO){
            var usernamePassword = new UsernamePasswordAuthenticationToken(authenticationDTO.login(), authenticationDTO.password()); 
            var auth = this.authenticationManager.authenticate(usernamePassword); 


            return ResponseEntity.ok().build();     
    }

    @PostMapping("/register")
    public ResponseEntity register(@RequestBody @Valid RegisterDTO data){
        if(this.userRepository.findByLogin(data.login())!=null){
            return ResponseEntity.badRequest().build(); 
        }
        String encryptedPassword = new BCryptPasswordEncoder().encode(data.password()); 

        User newUser = new User(data.login(), encryptedPassword, data.role()); 

        this.userRepository.save(newUser); 

        return ResponseEntity.ok().build();
    }
}
