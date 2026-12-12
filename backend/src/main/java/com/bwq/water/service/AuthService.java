package com.bwq.water.service;

import com.bwq.water.model.Role;
import com.bwq.water.model.User;
import com.bwq.water.repo.UserRepository;
import com.bwq.water.web.dto.AuthResponse;
import com.bwq.water.web.dto.LoginRequest;
import com.bwq.water.web.dto.RegisterRequest;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional
    public AuthResponse register(RegisterRequest req) {
        if (userRepository.existsByEmail(req.getEmail().trim().toLowerCase())) {
            throw new IllegalArgumentException("User with email " + req.getEmail() + " already exists.");
        }

        User user = new User();
        user.setName(req.getName().trim());
        user.setEmail(req.getEmail().trim().toLowerCase());
        user.setPassword(passwordEncoder.encode(req.getPassword()));
        user.setPhone(req.getPhone() != null ? req.getPhone().trim() : "");
        user.setWard(req.getWard() != null ? req.getWard().trim() : "Ward 1");
        user.setRole(Role.CITIZEN);

        User saved = userRepository.save(user);
        String token = "BWQ-TOKEN-" + UUID.randomUUID();

        return new AuthResponse(
                token,
                saved.getId(),
                saved.getName(),
                saved.getEmail(),
                saved.getPhone(),
                saved.getRole(),
                saved.getWard(),
                "Registration successful! Welcome to BWQ."
        );
    }

    public AuthResponse login(LoginRequest req) {
        User user = userRepository.findByEmail(req.getEmail().trim().toLowerCase())
                .orElseThrow(() -> new IllegalArgumentException("Invalid email or password."));

        if (!passwordEncoder.matches(req.getPassword(), user.getPassword())) {
            throw new IllegalArgumentException("Invalid email or password.");
        }

        String token = "BWQ-TOKEN-" + UUID.randomUUID();

        return new AuthResponse(
                token,
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getPhone(),
                user.getRole(),
                user.getWard(),
                "Login successful!"
        );
    }

    public User getUserByEmail(String email) {
        return userRepository.findByEmail(email.trim().toLowerCase()).orElse(null);
    }
}
