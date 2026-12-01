package com.example.demo.service;

import com.example.demo.dto.MedicineRequest;
import com.example.demo.dto.MedicineResponse;
import com.example.demo.model.Medicine;
import com.example.demo.repository.MedicineRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class MedicineService {

    private final MedicineRepository repository;

    public List<MedicineResponse> getAllMedicines() {

        return repository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public MedicineResponse getMedicine(Long id) {

        Medicine medicine = repository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Medicine not found"));

        return mapToResponse(medicine);
    }

    public List<MedicineResponse> search(String keyword) {

        return repository.findByNameContainingIgnoreCase(keyword)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public MedicineResponse save(MedicineRequest request) {

        Medicine medicine = Medicine.builder()
                .name(request.getName())
                .genericName(request.getGenericName())
                .manufacturer(request.getManufacturer())
                .dosageForm(request.getDosageForm())
                .strength(request.getStrength())
                .category(request.getCategory())
                .inStock(request.isInStock())
                .description(request.getDescription())
                .build();

        return mapToResponse(repository.save(medicine));
    }

    public MedicineResponse update(Long id, MedicineRequest request) {

        Medicine medicine = repository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Medicine not found"));

        medicine.setName(request.getName());
        medicine.setGenericName(request.getGenericName());
        medicine.setManufacturer(request.getManufacturer());
        medicine.setDosageForm(request.getDosageForm());
        medicine.setStrength(request.getStrength());
        medicine.setCategory(request.getCategory());
        medicine.setInStock(request.isInStock());
        medicine.setDescription(request.getDescription());

        return mapToResponse(repository.save(medicine));
    }

    public void delete(Long id) {

        repository.deleteById(id);
    }

    public Medicine saveMedicine(Medicine medicine) {

        return repository.save(medicine);
    }

    public Medicine updateMedicine(Long id, Medicine medicine) {

        medicine.setId(id);

        return repository.save(medicine);
    }

    public void deleteMedicine(Long id) {

        repository.deleteById(id);
    }

    public Medicine getMedicineById(Long id) {

        return repository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Medicine not found"));
    }

    public List<Medicine> searchMedicines(String keyword) {

        return repository.findByNameContainingIgnoreCase(keyword);
    }

    private MedicineResponse mapToResponse(Medicine medicine) {

        return MedicineResponse.builder()
                .id(medicine.getId())
                .name(medicine.getName())
                .genericName(medicine.getGenericName())
                .manufacturer(medicine.getManufacturer())
                .dosageForm(medicine.getDosageForm())
                .strength(medicine.getStrength())
                .category(medicine.getCategory())
                .inStock(medicine.isInStock())
                .description(medicine.getDescription())
                .build();
    }
}