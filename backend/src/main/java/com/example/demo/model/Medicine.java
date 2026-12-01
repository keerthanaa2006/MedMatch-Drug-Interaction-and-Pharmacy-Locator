package com.example.demo.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "medicines")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Medicine {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String genericName;

    @Column(nullable = false)
    private String manufacturer;

    @Column(nullable = false)
    private String dosageForm;

    @Column(nullable = false)
    private String strength;

    @Column(nullable = false)
    private String category;

    @Column(nullable = false)
    private boolean inStock;

    @Column(length = 2000)
    private String description;
}