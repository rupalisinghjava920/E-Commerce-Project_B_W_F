package com.ecommerc.security;

import com.ecommerc.entity.Authority;
import com.ecommerc.entity.User;
import com.ecommerc.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.HashSet;
import java.util.Optional;
import java.util.Set;

@Component
public class CustomAuthenticationProvider implements AuthenticationProvider {
    @Autowired
    private UserRepository userRepository;
    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public Authentication authenticate(Authentication authentication) throws AuthenticationException {
        String email=authentication.getName();
        System.out.println(email+" email is present");
        System.out.println("EMAIL received from frontend: " + email);
        String password=authentication.getCredentials().toString();
        System.out.println("Password received from frontend: " + password);

        User user= this.userRepository.findByEmail(email).orElseThrow(()->
                new UsernameNotFoundException("User not found Exceptions"));

        System.out.println(user+ " user is present");
        if(passwordEncoder.matches(password, user.getPassword())){
            return new UsernamePasswordAuthenticationToken(email,user.getPassword(),getAuthorities(user.getAuthorities()));
        }else {
            throw new BadCredentialsException("InValid credentials");
        }
    }

    private Set<SimpleGrantedAuthority> getAuthorities(Set<Authority> authorities) {
        Set<SimpleGrantedAuthority> list=new HashSet<>();
        for (Authority auth:authorities){
            list.add(new SimpleGrantedAuthority(auth.getAuthority()));
        }
        return list;
    }


    @Override
    public boolean supports(Class<?> authentication) {
        return authentication.equals(UsernamePasswordAuthenticationToken.class);
    }
}
