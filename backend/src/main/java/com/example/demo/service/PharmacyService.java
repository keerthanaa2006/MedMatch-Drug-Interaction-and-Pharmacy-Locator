package com.example.demo.service;

import com.example.demo.dto.PharmacyRequest;
import com.example.demo.dto.PharmacyResponse;
import com.example.demo.model.Pharmacy;
import com.example.demo.repository.PharmacyRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PharmacyService {

    private final PharmacyRepository repository;

  
    public List<PharmacyResponse> getAllPharmacies() {

        return repository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public PharmacyResponse getPharmacyById(Long id) {

        Pharmacy pharmacy = repository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Pharmacy not found"));

        return mapToResponse(pharmacy);
    }

    public List<PharmacyResponse> searchPharmacies(String keyword) {

    return repository
            .findByPharmacyNameContainingIgnoreCaseOrCityContainingIgnoreCaseOrAddressContainingIgnoreCase(
                    keyword,
                    keyword,
                    keyword
            )
            .stream()
            .map(this::mapToResponse)
            .collect(Collectors.toList());
}

   
    public PharmacyResponse savePharmacy(PharmacyRequest request) {

        Pharmacy pharmacy = Pharmacy.builder()
                .pharmacyName(request.getPharmacyName())
                .address(request.getAddress())
                .city(request.getCity())
                .state(request.getState())
                .pincode(request.getPincode())
                .phoneNumber(request.getPhoneNumber())
                .latitude(request.getLatitude())
                .longitude(request.getLongitude())
                .build();

        Pharmacy saved = repository.save(pharmacy);

        return mapToResponse(saved);
    }

    
    public PharmacyResponse updatePharmacy(Long id,
                                           PharmacyRequest request) {

        Pharmacy pharmacy = repository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Pharmacy not found"));

        pharmacy.setPharmacyName(request.getPharmacyName());
        pharmacy.setAddress(request.getAddress());
        pharmacy.setCity(request.getCity());
        pharmacy.setState(request.getState());
        pharmacy.setPincode(request.getPincode());
        pharmacy.setPhoneNumber(request.getPhoneNumber());
        pharmacy.setLatitude(request.getLatitude());
        pharmacy.setLongitude(request.getLongitude());

        Pharmacy updated = repository.save(pharmacy);

        return mapToResponse(updated);
    }

    public void deletePharmacy(Long id) {

        repository.deleteById(id);
    }

   
    private PharmacyResponse mapToResponse(Pharmacy pharmacy) {

        return PharmacyResponse.builder()
                .id(pharmacy.getId())
                .pharmacyName(pharmacy.getPharmacyName())
                .address(pharmacy.getAddress())
                .city(pharmacy.getCity())
                .state(pharmacy.getState())
                .pincode(pharmacy.getPincode())
                .phoneNumber(pharmacy.getPhoneNumber())
                .latitude(pharmacy.getLatitude())
                .longitude(pharmacy.getLongitude())
                .build();
    }
}