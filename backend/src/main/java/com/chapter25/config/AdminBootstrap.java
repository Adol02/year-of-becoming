package com.chapter25.config;

import com.chapter25.domain.Models.AdminUser;
import com.chapter25.repo.AdminUserRepository;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.nio.file.Files;
import java.nio.file.Path;
import java.security.SecureRandom;

@Component
public class AdminBootstrap implements ApplicationRunner {
    private final AdminUserRepository users;
    private final PasswordEncoder encoder;
    private final AppProperties properties;

    public AdminBootstrap(AdminUserRepository users, PasswordEncoder encoder, AppProperties properties) {
        this.users = users;
        this.encoder = encoder;
        this.properties = properties;
    }

    @Override
    public void run(ApplicationArguments args) throws Exception {
        Path dir = Path.of(".secrets");
        Files.createDirectories(dir);
        Path jwt = dir.resolve("jwt-secret");
        if ((properties.getJwtSecret() == null || properties.getJwtSecret().isBlank()) && Files.notExists(jwt)) {
            Files.writeString(jwt, random(48));
        }
        if (users.count() > 0) {
            return;
        }
        String password = properties.getAdminPassword();
        Path passwordFile = dir.resolve("admin-password");
        if (password == null || password.isBlank()) {
            if (Files.exists(passwordFile)) {
                password = Files.readString(passwordFile).trim();
            } else {
                password = random(24);
                Files.writeString(passwordFile, password + "\n");
            }
        }
        AdminUser user = new AdminUser();
        user.username = properties.getAdminUsername();
        user.passwordHash = encoder.encode(password);
        users.save(user);
    }

    private static String random(int length) {
        final String alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";
        SecureRandom random = new SecureRandom();
        StringBuilder builder = new StringBuilder(length);
        for (int i = 0; i < length; i++) {
            builder.append(alphabet.charAt(random.nextInt(alphabet.length())));
        }
        return builder.toString();
    }
}
