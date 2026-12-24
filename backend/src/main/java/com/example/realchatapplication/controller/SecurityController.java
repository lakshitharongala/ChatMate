package com.example.realchatapplication.controller;

import com.example.realchatapplication.model.User;
import com.example.realchatapplication.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.nio.charset.StandardCharsets;
import java.util.Map;

@RestController
@RequestMapping("/api/security")
public class SecurityController {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public SecurityController(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @PutMapping("/change-password")
    public ResponseEntity<?> changePassword(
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

        String currentPassword = request.get("currentPassword");
        String newPassword = request.get("newPassword");
        String confirmPassword = request.get("confirmPassword");

        if (currentPassword == null ||
                newPassword == null ||
                confirmPassword == null) {

            return ResponseEntity.badRequest().body(
                    Map.of("message", "All password fields are required"));
        }

        if (!passwordEncoder.matches(currentPassword, user.getPassword())) {

            return ResponseEntity.badRequest().body(
                    Map.of("message", "Current password is incorrect"));
        }

        if (!newPassword.equals(confirmPassword)) {

            return ResponseEntity.badRequest().body(
                    Map.of("message", "Passwords do not match"));
        }

        if (newPassword.length() < 8 ||
                newPassword.getBytes(StandardCharsets.UTF_8).length > 72 ||
                !newPassword.matches(".*[A-Z].*") ||
                !newPassword.matches(".*[a-z].*") ||
                !newPassword.matches(".*[0-9].*") ||
                !newPassword.matches(".*[^a-zA-Z0-9\\s].*")) {

            return ResponseEntity.badRequest().body(
                    Map.of("message",
                            "New password does not meet security requirements"));
        }

        if (passwordEncoder.matches(newPassword, user.getPassword())) {

            return ResponseEntity.badRequest().body(
                    Map.of("message",
                            "New password must differ from current password"));
        }

        user.setPassword(passwordEncoder.encode(newPassword));

        userRepository.save(user);

        return ResponseEntity.ok(Map.of(
                "message", "Password changed successfully"
        ));
    }
}