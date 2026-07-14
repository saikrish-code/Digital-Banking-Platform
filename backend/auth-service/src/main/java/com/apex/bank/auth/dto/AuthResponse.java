package com.apex.bank.auth.dto;

import lombok.Builder;
import lombok.Data;
import java.util.Set;
import java.util.UUID;

@Data
@Builder
public class AuthResponse {
    private String token;
    private String refreshToken;
    private UUID userId;
    private String email;
    private Set<String> roles;
    private boolean mfaRequired;
    private String status;
}
