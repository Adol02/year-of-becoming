package com.chapter25.web;

import com.chapter25.domain.Models.AdminUser;
import com.chapter25.repo.AdminUserRepository;
import com.chapter25.security.JwtService;
import com.chapter25.service.RateLimiter;
import com.chapter25.web.Requests.LoginRequest;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import java.time.Duration;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final AdminUserRepository users;
    private final PasswordEncoder encoder;
    private final JwtService jwtService;
    private final RateLimiter rateLimiter;

    public AuthController(AdminUserRepository users, PasswordEncoder encoder, JwtService jwtService, RateLimiter rateLimiter) {
        this.users = users;
        this.encoder = encoder;
        this.jwtService = jwtService;
        this.rateLimiter = rateLimiter;
    }

    @PostMapping("/login")
    public Map<String, String> login(@RequestBody LoginRequest request, HttpServletRequest http) {
        rateLimiter.check("login:" + clientIp(http), 8, Duration.ofMinutes(15));
        AdminUser user = request.username() == null ? null : users.findByUsername(request.username().trim()).orElse(null);
        if (user == null || request.password() == null || !encoder.matches(request.password(), user.passwordHash)) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Those details do not match.");
        }
        return Map.of("token", jwtService.create(user.username), "username", user.username);
    }

    @GetMapping("/me")
    public Map<String, String> me(Authentication authentication) {
        return Map.of("username", authentication.getName());
    }

    static String clientIp(HttpServletRequest request) {
        String forwarded = request.getHeader("X-Forwarded-For");
        if (forwarded != null && !forwarded.isBlank()) {
            return forwarded.split(",")[0].trim();
        }
        return request.getRemoteAddr();
    }
}
