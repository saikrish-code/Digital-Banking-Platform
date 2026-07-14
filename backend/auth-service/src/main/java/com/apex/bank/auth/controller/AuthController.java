package com.apex.bank.auth.controller;

import com.apex.bank.auth.dto.*;
import com.apex.bank.auth.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/auth")
public class AuthController {

    @Autowired
    private AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@RequestBody RegisterRequest request) {
        return ResponseEntity.ok(authService.register(request));
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody LoginRequest request) {
        return ResponseEntity.ok(authService.login(request));
    }

    @PostMapping("/refresh")
    public ResponseEntity<AuthResponse> refresh(@RequestParam String token) {
        return ResponseEntity.ok(authService.refresh(token));
    }

    @PostMapping("/mfa/setup")
    public ResponseEntity<Map<String, String>> setupMfa(@RequestHeader("X-User-Id") String userId) {
        String secret = authService.generateMfaSecret(UUID.fromString(userId));
        return ResponseEntity.ok(Map.of(
            "secret", secret,
            "qrCodeUrl", "otpauth://totp/ApexBank:" + userId + "?secret=" + secret + "&issuer=ApexBank"
        ));
    }

    @PostMapping("/mfa/verify")
    public ResponseEntity<Map<String, String>> verifyMfa(
            @RequestHeader("X-User-Id") String userId,
            @RequestBody Map<String, String> body) {
        String code = body.get("code");
        authService.verifyAndEnableMfa(UUID.fromString(userId), code);
        return ResponseEntity.ok(Map.of("message", "MFA enabled successfully"));
    }
}
