package com.apex.bank.auth.controller;

import com.apex.bank.auth.dto.ProfileRequest;
import com.apex.bank.auth.entity.UserProfile;
import com.apex.bank.auth.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/v1/users")
public class UserController {

    @Autowired
    private AuthService authService;

    @GetMapping("/profile")
    public ResponseEntity<UserProfile> getProfile(@RequestHeader("X-User-Id") String userId) {
        return ResponseEntity.ok(authService.getProfile(UUID.fromString(userId)));
    }

    @PutMapping("/profile")
    public ResponseEntity<UserProfile> updateProfile(
            @RequestHeader("X-User-Id") String userId,
            @RequestBody ProfileRequest request) {
        return ResponseEntity.ok(authService.updateProfile(UUID.fromString(userId), request));
    }
}
