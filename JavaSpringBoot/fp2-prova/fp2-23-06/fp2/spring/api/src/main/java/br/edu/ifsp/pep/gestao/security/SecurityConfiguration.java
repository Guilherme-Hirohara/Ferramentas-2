package br.edu.ifsp.pep.gestao.security;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
@EnableWebSecurity

public class SecurityConfiguration {

    @Bean //Para instanciar nossa classe 

    public SecurityFilterChain securityFilterChain(HttpSecurity httpSecurity){
        return httpSecurity
                .csrf(csrf -> csrf.disable())
                .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS)) //Aqui cria a sessão que queremos, no caso stateless 
                .authorizeHttpRequests(authorization -> authorization //Com este tipo de authorization, conseguimos fazer com que as requests realizadas deve possui autorização 
                    .requestMatchers(HttpMethod.POST, "/auth/register").permitAll()
                    .requestMatchers(HttpMethod.POST, "/auth/login").permitAll()
                    .requestMatchers(HttpMethod.POST, "/vendas").hasRole("ADMIN")
                    .anyRequest().authenticated() 
                    )
                    
                .build(); //cria o nosso objeto 
     }

     @Bean
     public AuthenticationManager authenticationManager(AuthenticationConfiguration auth) throws Exception{
        return auth.getAuthenticationManager();  
     }

     @Bean 
     public PasswordEncoder passwordEncoder(){
        return new BCryptPasswordEncoder(); //Faz a criptografia das nossas senhas
     }


}
