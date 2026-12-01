package com.example.demo.controller;

import com.example.demo.repository.UserRepository;
import com.example.demo.repository.MedicineRepository;
import com.example.demo.repository.PharmacyRepository;
import com.example.demo.repository.InteractionRepository;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class AdminController {

    private final UserRepository userRepository;
    private final MedicineRepository medicineRepository;
    private final PharmacyRepository pharmacyRepository;
    private final InteractionRepository interactionRepository;

    @GetMapping("/stats")
    public ResponseEntity<?> getDashboardStats(
            Authentication authentication) {

        if (authentication == null ||
                !authentication.isAuthenticated()) {

            return ResponseEntity
                    .status(401)
                    .body("Unauthorized");
        }

        Map<String, Long> stats = new HashMap<>();

        stats.put("totalUsers", userRepository.count());
        stats.put("totalMedicines", medicineRepository.count());
        stats.put("totalPharmacies", pharmacyRepository.count());
        stats.put("totalInteractions", interactionRepository.count());

        return ResponseEntity.ok(stats);
    }
}