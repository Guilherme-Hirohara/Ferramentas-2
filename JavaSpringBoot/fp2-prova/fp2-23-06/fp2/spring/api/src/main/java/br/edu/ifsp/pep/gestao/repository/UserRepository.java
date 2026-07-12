package br.edu.ifsp.pep.gestao.repository;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.security.core.userdetails.UserDetails;

import br.edu.ifsp.pep.gestao.domain.user.User;
public interface UserRepository extends JpaRepository<User, String>{
    
    UserDetails findByLogin(String login); 
}
