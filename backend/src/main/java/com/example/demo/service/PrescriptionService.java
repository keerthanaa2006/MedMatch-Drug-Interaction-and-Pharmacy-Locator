package com.example.demo.service;

import com.example.demo.dto.PrescriptionRequest;
import com.example.demo.dto.PrescriptionResponse;
import com.example.demo.model.Prescription;
import com.example.demo.model.User;
import com.example.demo.repository.PrescriptionRepository;
import com.example.demo.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PrescriptionService {

    private final PrescriptionRepository repository;
    private final UserRepository userRepository;

    // Get prescriptions belonging only to the logged-in user
    public List<PrescriptionResponse> getAllPrescriptions() {

        User patient = getCurrentUser();

        return repository.findByPatient(patient)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    // Get one prescription only if it belongs to the logged-in user
    public PrescriptionResponse getPrescription(Long id) {

        User patient = getCurrentUser();

        Prescription prescription = repository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Prescription not found"));

        if (!prescription.getPatient().getId().equals(patient.getId())) {
            throw new RuntimeException("You are not authorized to access this prescription");
        }

        return mapToResponse(prescription);
    }

    // Create prescription for the logged-in user
    public PrescriptionResponse save(PrescriptionRequest request) {

        User patient = getCurrentUser();

        Prescription prescription = Prescription.builder()
                .patient(patient)
                .medicineName(request.getMedicineName())
                .dosage(request.getDosage())
                .status(request.getStatus())
                .dateIssued(LocalDate.now())
                .build();

        return mapToResponse(repository.save(prescription));
    }

    // Update only the logged-in user's prescription
    public PrescriptionResponse update(
            Long id,
            PrescriptionRequest request) {

        User patient = getCurrentUser();

        Prescription prescription = repository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Prescription not found"));

        if (!prescription.getPatient().getId().equals(patient.getId())) {
            throw new RuntimeException(
                    "You are not authorized to update this prescription");
        }

        prescription.setMedicineName(request.getMedicineName());
        prescription.setDosage(request.getDosage());
        prescription.setStatus(request.getStatus());

        return mapToResponse(repository.save(prescription));
    }

    // Delete only the logged-in user's prescription
    public void delete(Long id) {

        User patient = getCurrentUser();

        Prescription prescription = repository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Prescription not found"));

        if (!prescription.getPatient().getId().equals(patient.getId())) {
            throw new RuntimeException(
                    "You are not authorized to delete this prescription");
        }

        repository.delete(prescription);
    }

    // Get currently logged-in user from JWT authentication
    private User getCurrentUser() {

        String username = SecurityContextHolder
                .getContext()
                .getAuthentication()
                .getName();

        return userRepository.findByUsername(username)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));
    }

    private PrescriptionResponse mapToResponse(
            Prescription prescription) {

        return PrescriptionResponse.builder()
                .id(prescription.getId())
                .patientId(prescription.getPatient().getId())
                .patientName(prescription.getPatient().getUsername())
                .medicineName(prescription.getMedicineName())
                .dosage(prescription.getDosage())
                .dateIssued(prescription.getDateIssued())
                .status(prescription.getStatus())
                .build();
    }
}