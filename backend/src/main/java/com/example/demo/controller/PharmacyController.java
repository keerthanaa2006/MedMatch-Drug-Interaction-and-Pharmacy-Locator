package com.example.demo.controller;

import com.example.demo.dto.PharmacyRequest;
import com.example.demo.dto.PharmacyResponse;
import com.example.demo.service.PharmacyService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/pharmacies")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class PharmacyController {

    private final PharmacyService service;

    @GetMapping
    public ResponseEntity<List<PharmacyResponse>> getAllPharmacies() {
        return ResponseEntity.ok(service.getAllPharmacies());
    }

    @GetMapping("/{id}")
    public ResponseEntity<PharmacyResponse> getPharmacy(@PathVariable Long id) {
        return ResponseEntity.ok(service.getPharmacyById(id));
    }

    @GetMapping("/search/{keyword}")
public ResponseEntity<List<PharmacyResponse>> searchPharmacies(
        @PathVariable String keyword) {

    return ResponseEntity.ok(
            service.searchPharmacies(keyword)
    );
}

    @PostMapping
    public ResponseEntity<PharmacyResponse> save(
            @RequestBody PharmacyRequest request) {

        return new ResponseEntity<>(
                service.savePharmacy(request),
                HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<PharmacyResponse> update(
            @PathVariable Long id,
            @RequestBody PharmacyRequest request) {

        return ResponseEntity.ok(
                service.updatePharmacy(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> delete(
            @PathVariable Long id) {

        service.deletePharmacy(id);

        return ResponseEntity.ok("Pharmacy deleted successfully.");
    }
}