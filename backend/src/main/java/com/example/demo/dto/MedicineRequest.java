package com.example.demo.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MedicineRequest {

    private String name;
    private String genericName;
    private String manufacturer;
    private String dosageForm;
    private String strength;
    private String category;
    private boolean inStock;
    private String description;
}