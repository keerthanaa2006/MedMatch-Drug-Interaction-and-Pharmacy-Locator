package com.example.demo.controller;

import com.example.demo.dto.InteractionRequest;
import com.example.demo.dto.InteractionResponse;
import com.example.demo.service.InteractionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/interactions")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class InteractionController {

    private final InteractionService service;

    @GetMapping
    public ResponseEntity<List<InteractionResponse>> getAll() {
        return ResponseEntity.ok(service.getAllInteractions());
    }

    // IMPORTANT: only numbers are allowed as ID
    @GetMapping("/{id:\\d+}")
    public ResponseEntity<InteractionResponse> getById(
            @PathVariable Long id) {

        return ResponseEntity.ok(service.getInteraction(id));
    }

    @GetMapping("/search")
    public ResponseEntity<List<InteractionResponse>> search(
            @RequestParam String keyword) {

        return ResponseEntity.ok(service.search(keyword));
    }

    // Check existing interaction from MySQL
    @GetMapping("/check")
    public ResponseEntity<?> checkInteraction(
            @RequestParam String medicineA,
            @RequestParam String medicineB) {

        InteractionResponse result =
                service.checkInteraction(medicineA, medicineB);

        if (result == null) {
            return ResponseEntity.ok(
                    "No interaction data found in the database."
            );
        }

        return ResponseEntity.ok(result);
    }

    // Admin: add interaction
    @PostMapping
    public ResponseEntity<InteractionResponse> save(
            @RequestBody InteractionRequest request) {

        return new ResponseEntity<>(
                service.save(request),
                HttpStatus.CREATED
        );
    }

    // Admin: update interaction
    @PutMapping("/{id:\\d+}")
    public ResponseEntity<InteractionResponse> update(
            @PathVariable Long id,
            @RequestBody InteractionRequest request) {

        return ResponseEntity.ok(
                service.update(id, request)
        );
    }

    // Admin: delete interaction
    @DeleteMapping("/{id:\\d+}")
    public ResponseEntity<String> delete(
            @PathVariable Long id) {

        service.delete(id);

        return ResponseEntity.ok(
                "Interaction deleted successfully."
        );
    }
}