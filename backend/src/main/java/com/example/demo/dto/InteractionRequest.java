package com.example.demo.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class InteractionRequest {

    private String medicineA;

    private String medicineB;

    private String severity;

    private String description;
}