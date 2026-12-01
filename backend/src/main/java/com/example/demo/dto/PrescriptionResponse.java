package com.example.demo.dto;

import lombok.*;

import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PrescriptionResponse {

    private Long id;

    private Long patientId;

    private String patientName;

    private String medicineName;

    private String dosage;

    private LocalDate dateIssued;

    private String status;
}