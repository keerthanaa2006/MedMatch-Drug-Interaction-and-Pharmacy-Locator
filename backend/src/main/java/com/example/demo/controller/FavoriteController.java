package com.example.demo.controller;

import com.example.demo.dto.FavoriteMedicineRequest;
import com.example.demo.dto.FavoriteMedicineResponse;
import com.example.demo.service.FavoriteService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/favorites")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class FavoriteController {

    private final FavoriteService service;

    /*
     * Get favorites only for the logged-in user.
     */
    @GetMapping
    public ResponseEntity<List<FavoriteMedicineResponse>> getMyFavorites(
            Authentication authentication) {

        String username = authentication.getName();

        return ResponseEntity.ok(
                service.getFavoritesForUser(username)
        );
    }

    /*
     * Existing endpoint.
     */
    @PostMapping
    public ResponseEntity<FavoriteMedicineResponse> save(
            @RequestBody FavoriteMedicineRequest request) {

        return new ResponseEntity<>(
                service.save(request),
                HttpStatus.CREATED
        );
    }

    /*
     * Add favorite for the logged-in user.
     */
    @PostMapping("/{medicineId}")
    public ResponseEntity<FavoriteMedicineResponse> saveForCurrentUser(
            @PathVariable Long medicineId,
            Authentication authentication) {

        String username = authentication.getName();

        return new ResponseEntity<>(
                service.saveForCurrentUser(
                        username,
                        medicineId
                ),
                HttpStatus.CREATED
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> delete(
            @PathVariable Long id) {

        service.delete(id);

        return ResponseEntity.ok(
                "Favorite deleted successfully."
        );
    }
}