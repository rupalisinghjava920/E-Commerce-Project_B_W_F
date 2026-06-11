package com.ecommerc.controller;

import com.ecommerc.entity.User;
import com.ecommerc.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/users")
@CrossOrigin(origins = "http://localhost:3000")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    @GetMapping("/delivery-boys")
    public List<User> getDeliveryBoys() {
        return userRepository.findByAuthorities_Authority("ROLE_DELIVERY_BOY");
    }
}
