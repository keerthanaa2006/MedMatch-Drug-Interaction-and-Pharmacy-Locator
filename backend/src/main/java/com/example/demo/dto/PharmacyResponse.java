package com.example.demo.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PharmacyResponse {

    private Long id;

    private String pharmacyName;

    private String address;

    private String city;

    private String state;

    private String pincode;

    private String phoneNumber;

    private Double latitude;

    private Double longitude;
}