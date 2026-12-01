package com.example.demo.service;

import com.example.demo.dto.FavoriteMedicineRequest;
import com.example.demo.dto.FavoriteMedicineResponse;
import com.example.demo.model.FavoriteMedicine;
import com.example.demo.model.Medicine;
import com.example.demo.model.User;
import com.example.demo.repository.FavoriteMedicineRepository;
import com.example.demo.repository.MedicineRepository;
import com.example.demo.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class FavoriteService {

    private final FavoriteMedicineRepository repository;
    private final UserRepository userRepository;
    private final MedicineRepository medicineRepository;

    /*
     * Get favorites only for the logged-in user.
     */
    public List<FavoriteMedicineResponse> getFavoritesForUser(
            String username) {

        User user = userRepository.findByUsername(username)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        return repository.findByUserId(user.getId())
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    /*
     * Existing save method.
     */
    public FavoriteMedicineResponse save(
            FavoriteMedicineRequest request) {

        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        Medicine medicine = medicineRepository
                .findById(request.getMedicineId())
                .orElseThrow(() ->
                        new RuntimeException("Medicine not found"));

        FavoriteMedicine favorite = FavoriteMedicine.builder()
                .user(user)
                .medicine(medicine)
                .build();

        return mapToResponse(
                repository.save(favorite)
        );
    }

    /*
     * Save favorite for the currently logged-in user.
     */
    public FavoriteMedicineResponse saveForCurrentUser(
            String username,
            Long medicineId) {

        User user = userRepository.findByUsername(username)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        Medicine medicine = medicineRepository
                .findById(medicineId)
                .orElseThrow(() ->
                        new RuntimeException("Medicine not found"));

        FavoriteMedicine favorite = FavoriteMedicine.builder()
                .user(user)
                .medicine(medicine)
                .build();

        return mapToResponse(
                repository.save(favorite)
        );
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }

    private FavoriteMedicineResponse mapToResponse(
            FavoriteMedicine favorite) {

        return FavoriteMedicineResponse.builder()
                .id(favorite.getId())
                .userId(favorite.getUser().getId())
                .username(favorite.getUser().getUsername())
                .medicineId(favorite.getMedicine().getId())
                .medicineName(favorite.getMedicine().getName())
                .build();
    }
}