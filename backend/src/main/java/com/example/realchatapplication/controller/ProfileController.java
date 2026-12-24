package com.example.realchatapplication.controller;

import com.example.realchatapplication.model.User;
import com.example.realchatapplication.repository.UserRepository;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.Map;

@RestController
@RequestMapping("/api/profile")
public class ProfileController {

    private final UserRepository userRepository;

    public ProfileController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // Get own profile
    @GetMapping
    public ResponseEntity<?> getProfile(Principal principal) {

        if (principal == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        User user = userRepository.findByUsername(principal.getName())
                .orElse(null);

        if (user == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(Map.of(
                "username", user.getUsername(),
                "email", user.getEmail(),
                "bio", user.getBio() == null ? "" : user.getBio()
        ));
    }

    // Update own profile
    @PutMapping
    public ResponseEntity<?> updateProfile(
            @RequestBody Map<String, String> request,
            Principal principal) {

        if (principal == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        User user = userRepository.findByUsername(principal.getName())
                .orElse(null);

        if (user == null) {
            return ResponseEntity.notFound().build();
        }

        String email = request.get("email");
        String bio = request.get("bio");

        email = email == null ? "" : email.trim();
        bio = bio == null ? "" : bio.trim();

        if (email.length() > 254 ||
                !email.matches("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$")) {
            return ResponseEntity.badRequest().body(
                    Map.of("message", "Enter a valid email address"));
        }

        if (bio.length() > 150) {
            return ResponseEntity.badRequest().body(
                    Map.of("message", "Bio cannot exceed 150 characters"));
        }

        if (userRepository.existsByEmailAndIdNot(email, user.getId())) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(
                    Map.of("message", "Email is already registered"));
        }

        user.setEmail(email);
        user.setBio(bio);

        try {
            userRepository.saveAndFlush(user);
        } catch (DataIntegrityViolationException e) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(
                    Map.of("message", "Profile could not be saved"));
        }

        return ResponseEntity.ok(Map.of(
                "message", "Profile updated successfully",
                "username", user.getUsername(),
                "email", user.getEmail(),
                "bio", user.getBio()
        ));
    }

    // View another user's public profile
    @GetMapping("/{username}")
    public ResponseEntity<?> getPublicProfile(
            @PathVariable String username,
            Principal principal) {

        if (principal == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        User user = userRepository.findByUsername(username)
                .orElse(null);

        if (user == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(Map.of(
                "username", user.getUsername(),
                "bio", user.getBio() == null ? "" : user.getBio(),
                "online", user.isOnline()
        ));
    }
}