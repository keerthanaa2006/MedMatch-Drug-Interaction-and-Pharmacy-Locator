package com.example.demo.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PrescriptionRequest {

    private Long patientId;

    private String medicineName;

    private String dosage;

    private String status;
}