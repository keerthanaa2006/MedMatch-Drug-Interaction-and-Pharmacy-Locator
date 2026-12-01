package com.example.demo.repository;

import com.example.demo.model.Interaction;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface InteractionRepository extends JpaRepository<Interaction, Long> {

    List<Interaction> findByMedicineAContainingIgnoreCaseOrMedicineBContainingIgnoreCase(
            String medicineA,
            String medicineB
    );

    Optional<Interaction> findByMedicineAIgnoreCaseAndMedicineBIgnoreCase(
            String medicineA,
            String medicineB
    );
}