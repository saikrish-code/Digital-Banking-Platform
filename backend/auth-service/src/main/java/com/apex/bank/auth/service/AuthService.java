package com.apex.bank.auth.service;

import com.apex.bank.auth.dto.*;
import com.apex.bank.auth.entity.*;
import com.apex.bank.auth.repository.*;
import com.apex.bank.auth.util.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.*;
import java.util.stream.Collectors;

@Service
@Transactional
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private RoleRepository roleRepository;

    @Autowired
    private UserProfileRepository userProfileRepository;

    @Autowired
    private RefreshTokenRepository refreshTokenRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtil jwtUtil;

    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already in use");
        }

        Role userRole = roleRepository.findByName("ROLE_USER")
                .orElseGet(() -> {
                    Role role = new Role(null, "ROLE_USER");
                    return roleRepository.save(role);
                });

        User user = User.builder()
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .phone(request.getPhone())
                .status("ACTIVE")
                .kycStatus("NOT_STARTED")
                .roles(Set.of(userRole))
                .build();

        User savedUser = userRepository.save(user);

        UserProfile profile = UserProfile.builder()
                .userId(savedUser.getId())
                .firstName(request.getFirstName())
                .lastName(request.getLastName())
                .build();

        userProfileRepository.save(profile);

        return authenticateUser(savedUser);
    }

    public AuthResponse login(LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid credentials"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid credentials");
        }

        if (user.isMfaEnabled()) {
            if (request.getMfaCode() == null || request.getMfaCode().isEmpty()) {
                return AuthResponse.builder()
                        .mfaRequired(true)
                        .email(user.getEmail())
                        .build();
            }
            // Mock MFA code check: let's verify if code matches a simple mock TOTP pattern (e.g. 6 digits)
            if (!"123456".equals(request.getMfaCode())) {
                throw new RuntimeException("Invalid MFA Code");
            }
        }

        return authenticateUser(user);
    }

    private AuthResponse authenticateUser(User user) {
        String rolesStr = user.getRoles().stream()
                .map(Role::getName)
                .collect(Collectors.joining(","));

        String token = jwtUtil.generateToken(user.getId().toString(), user.getEmail(), rolesStr);

        // Generate Refresh Token
        refreshTokenRepository.deleteByUserId(user.getId());
        String refreshTokenString = UUID.randomUUID().toString();
        RefreshToken refreshToken = RefreshToken.builder()
                .userId(user.getId())
                .token(refreshTokenString)
                .expiryDate(Instant.now().plusMillis(604800000)) // 7 days
                .revoked(false)
                .build();

        refreshTokenRepository.save(refreshToken);

        return AuthResponse.builder()
                .token(token)
                .refreshToken(refreshTokenString)
                .userId(user.getId())
                .email(user.getEmail())
                .roles(user.getRoles().stream().map(Role::getName).collect(Collectors.toSet()))
                .mfaRequired(false)
                .status(user.getStatus())
                .build();
    }

    public String generateMfaSecret(UUID userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        String secret = "JBSWY3DPEHPK3PXP"; // Simple static Base32 mock key
        user.setMfaSecret(secret);
        userRepository.save(user);
        return secret;
    }

    public void verifyAndEnableMfa(UUID userId, String code) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if ("123456".equals(code)) {
            user.setMfaEnabled(true);
            userRepository.save(user);
        } else {
            throw new RuntimeException("Invalid code. Verification failed.");
        }
    }

    public AuthResponse refresh(String refreshTokenStr) {
        RefreshToken token = refreshTokenRepository.findByToken(refreshTokenStr)
                .orElseThrow(() -> new RuntimeException("Invalid Refresh Token"));

        if (token.isRevoked() || token.getExpiryDate().isBefore(Instant.now())) {
            throw new RuntimeException("Expired or revoked Refresh Token");
        }

        User user = userRepository.findById(token.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        return authenticateUser(user);
    }

    public UserProfile getProfile(UUID userId) {
        return userProfileRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Profile not found"));
    }

    public UserProfile updateProfile(UUID userId, ProfileRequest request) {
        UserProfile profile = userProfileRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Profile not found"));

        profile.setFirstName(request.getFirstName());
        profile.setLastName(request.getLastName());
        profile.setDob(request.getDob());
        profile.setAddressLine1(request.getAddressLine1());
        profile.setAddressLine2(request.getAddressLine2());
        profile.setCity(request.getCity());
        profile.setState(request.getState());
        profile.setPostalCode(request.getPostalCode());
        profile.setCountry(request.getCountry());
        profile.setPan(request.getPan());
        profile.setPassport(request.getPassport());
        profile.setAadhaar(request.getAadhaar());
        profile.setIncomeRange(request.getIncomeRange());
        profile.setEmploymentStatus(request.getEmploymentStatus());
        if (request.getProfilePictureUrl() != null) {
            profile.setProfilePictureUrl(request.getProfilePictureUrl());
        }

        // Trigger automatic KYC update if government IDs are present
        if (request.getPan() != null || request.getAadhaar() != null || request.getPassport() != null) {
            User user = userRepository.findById(userId).orElse(null);
            if (user != null) {
                user.setKycStatus("APPROVED"); // Auto-approve for demo realism
                userRepository.save(user);
            }
        }

        return userProfileRepository.save(profile);
    }
}
