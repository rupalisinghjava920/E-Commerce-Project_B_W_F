package com.ecommerc.controller;

import com.ecommerc.dto.LoginDto;
import com.ecommerc.entity.Authority;
import com.ecommerc.dto.UserDto;
import com.ecommerc.entity.User;
import com.ecommerc.repository.AuthorityRepository;
import com.ecommerc.repository.UserRepository;
import com.ecommerc.service.OtpService;
import jakarta.servlet.http.HttpSession;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import jakarta.validation.Valid;

import java.util.*;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {

    @Autowired
    private AuthorityRepository authorityRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private OtpService otpService;
    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @PostMapping("/register")
    public User register(@Valid @RequestBody UserDto userDto) {

        User user = new User();
        user.setName(userDto.getName());
        user.setEmail(userDto.getEmail());
        user.setPassword(passwordEncoder.encode(userDto.getPassword()));
//        user.setConfirmPassword(userDto.getConfirmPassword());
        user.setPhoneNo(userDto.getPhoneNo());
        user.setTermsAccepted(userDto.isTermsAccepted());


        Set<Authority> authorities = new HashSet<>();

        if (userDto.getAuthorities() != null && !userDto.getAuthorities().isEmpty()) {

            for (Authority authObj : userDto.getAuthorities()) {
                Authority authority = authorityRepository
                        .findByAuthority(authObj.getAuthority());

                authorities.add(authority);
            }

        } else {
            // default role
            Authority authority = authorityRepository.findByAuthority("ROLE_USER");
            authorities.add(authority);
        }

        user.setAuthorities(authorities);


        return this.userRepository.save(user);
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody UserDto userDto, HttpSession session) throws Exception {
        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            userDto.getEmail(), userDto.getPassword()
                    )
            );

            System.out.println("email is hear"+ authentication);
            SecurityContextHolder.getContext().setAuthentication(authentication);

            session.setAttribute("SPRING_SECURITY_CONTEXT", SecurityContextHolder.getContext());


            User user = userRepository.findByEmail(userDto.getEmail())
                    .orElseThrow(() -> new Exception("User not found"));
            System.out.println(user + "controller user");

            String authority = user.getAuthorities().stream()
                    .findFirst()
                    .map(Authority::getAuthority)
                    .orElse("ROLE_USER");


            LoginDto response = new LoginDto(
                    user.getId(),
                    user.getEmail(),
                    authority
            );

            return ResponseEntity.ok(response);

        } catch (BadCredentialsException e) {
            throw new Exception("Invalid credentials");
        }
    }

    @PostMapping("/reset-password")
    public ResponseEntity<?> resetPassword(@RequestBody Map<String, String> req) {

        String email = req.get("email");
        String password = req.get("password");

        Optional<User> userOpt = userRepository.findByEmail(email);

        if (userOpt.isEmpty()) {
            return ResponseEntity.status(400).body("User not found");
        }

        if (!otpService.isVerified(email)) {
            return ResponseEntity.status(403).body("OTP not verified");
        }
        User user = userOpt.get();
        user.setPassword(passwordEncoder.encode(password));

        userRepository.save(user);

        return ResponseEntity.ok("Password updated successfully");
    }

}
