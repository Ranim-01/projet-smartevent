package com.smartevent.backend.controller;

import com.smartevent.backend.model.User;
import com.smartevent.backend.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {

    @Autowired
    private UserService userService;

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) {
        try {
            User savedUser = userService.registerUser(user);
            return ResponseEntity.ok(savedUser);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Erreur: " + e.getMessage());
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User loginRequest) {
        Optional<User> userContent = userService.authenticateUser(loginRequest.getEmail(), loginRequest.getPassword());
        
        if (userContent.isPresent()) {
            return ResponseEntity.ok(userContent.get());
        }
        return ResponseEntity.status(401).body("Email ou mot de passe incorrect");
    }
}
