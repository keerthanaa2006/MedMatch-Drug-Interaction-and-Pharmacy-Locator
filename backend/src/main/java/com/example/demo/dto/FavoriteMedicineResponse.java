package com.example.demo.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class FavoriteMedicineResponse {

    private Long id;

    private Long userId;

    private String username;

    private Long medicineId;

    private String medicineName;
}