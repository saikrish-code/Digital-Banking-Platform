package com.apex.bank.auth.dto;

import lombok.Data;

@Data
public class RegisterRequest {
    private String email;
    private String password;
    private String phone;
    private String firstName;
    private String lastName;
}
