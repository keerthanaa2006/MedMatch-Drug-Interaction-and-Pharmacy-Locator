package com.example.demo.controller;

import com.example.demo.dto.MedicineRequest;
import com.example.demo.dto.MedicineResponse;
import com.example.demo.model.Medicine;
import com.example.demo.service.MedicineService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/medicines")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class MedicineController {

    private final MedicineService service;

   
    @GetMapping
    public ResponseEntity<List<MedicineResponse>> getAllMedicines() {
        return ResponseEntity.ok(service.getAllMedicines());
    }

    @GetMapping("/{id}")
    public ResponseEntity<MedicineResponse> getMedicine(
            @PathVariable Long id) {

        return ResponseEntity.ok(service.getMedicine(id));
    }

    @GetMapping("/search")
    public ResponseEntity<List<MedicineResponse>> searchMedicine(
            @RequestParam String keyword) {

        return ResponseEntity.ok(service.search(keyword));
    }

   @PreAuthorize("hasRole('ADMIN')")
@PostMapping
public ResponseEntity<Medicine> addMedicine(
        @RequestBody Medicine medicine) {

    return new ResponseEntity<>(
            service.saveMedicine(medicine),
            HttpStatus.CREATED);
}

    @PreAuthorize("hasRole('ADMIN')")
@PutMapping("/dto/{id}")
public ResponseEntity<Medicine> updateMedicine(
        @PathVariable Long id,
        @RequestBody Medicine medicine) {

    return ResponseEntity.ok(
            service.updateMedicine(id, medicine));
}

    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteMedicine(
            @PathVariable Long id) {

        service.delete(id);

        return ResponseEntity.noContent().build();
    }


    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/entity")
    public ResponseEntity<Medicine> saveMedicine(
            @RequestBody Medicine medicine) {

        return new ResponseEntity<>(
                service.saveMedicine(medicine),
                HttpStatus.CREATED);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/{id}")
    public ResponseEntity<Medicine> updateMedicineEntity(
            @PathVariable Long id,
            @RequestBody Medicine medicine) {

        return ResponseEntity.ok(
                service.updateMedicine(id, medicine));
    }

    @GetMapping("/entity/{id}")
    public ResponseEntity<Medicine> getMedicineEntity(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                service.getMedicineById(id));
    }

    @GetMapping("/entity/search")
    public ResponseEntity<List<Medicine>> searchMedicineEntity(
            @RequestParam String keyword) {

        return ResponseEntity.ok(
                service.searchMedicines(keyword));
    }

    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/entity/{id}")
    public ResponseEntity<Void> deleteMedicineEntity(
            @PathVariable Long id) {

        service.deleteMedicine(id);

        return ResponseEntity.noContent().build();
    }
}