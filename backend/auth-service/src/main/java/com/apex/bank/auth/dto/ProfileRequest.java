package com.apex.bank.auth.dto;

import lombok.Data;
import java.time.LocalDate;

@Data
public class ProfileRequest {
    private String firstName;
    private String lastName;
    private LocalDate dob;
    private String addressLine1;
    private String addressLine2;
    private String city;
    private String state;
    private String postalCode;
    private String country;
    private String pan;
    private String passport;
    private String aadhaar;
    private String incomeRange;
    private String employmentStatus;
    private String profilePictureUrl;
}
