package com.example.demo.service;

import com.example.demo.dto.InteractionRequest;
import com.example.demo.dto.InteractionResponse;
import com.example.demo.model.Interaction;
import com.example.demo.repository.InteractionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class InteractionService {

    private final InteractionRepository repository;

    public List<InteractionResponse> getAllInteractions() {

        return repository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public InteractionResponse getInteraction(Long id) {

        Interaction interaction = repository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Interaction not found with id : " + id));

        return mapToResponse(interaction);
    }

    public List<InteractionResponse> search(String keyword) {

        return repository
                .findByMedicineAContainingIgnoreCaseOrMedicineBContainingIgnoreCase(
                        keyword,
                        keyword
                )
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    // NEW: Check two medicines using the data already stored in MySQL
    public InteractionResponse checkInteraction(String medicineA, String medicineB) {

        Interaction interaction = repository
                .findByMedicineAIgnoreCaseAndMedicineBIgnoreCase(
                        medicineA.trim(),
                        medicineB.trim()
                )
                .orElse(null);

        // Also check the reverse order
        if (interaction == null) {
            interaction = repository
                    .findByMedicineAIgnoreCaseAndMedicineBIgnoreCase(
                            medicineB.trim(),
                            medicineA.trim()
                    )
                    .orElse(null);
        }

        if (interaction == null) {
            return null;
        }

        return mapToResponse(interaction);
    }

    public InteractionResponse save(InteractionRequest request) {

        Interaction interaction = Interaction.builder()
                .medicineA(request.getMedicineA())
                .medicineB(request.getMedicineB())
                .severity(request.getSeverity())
                .description(request.getDescription())
                .build();

        return mapToResponse(repository.save(interaction));
    }

    public InteractionResponse update(Long id, InteractionRequest request) {

        Interaction interaction = repository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Interaction not found with id : " + id));

        interaction.setMedicineA(request.getMedicineA());
        interaction.setMedicineB(request.getMedicineB());
        interaction.setSeverity(request.getSeverity());
        interaction.setDescription(request.getDescription());

        Interaction updatedInteraction = repository.save(interaction);

        return mapToResponse(updatedInteraction);
    }

    public void delete(Long id) {

        Interaction interaction = repository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Interaction not found with id : " + id));

        repository.delete(interaction);
    }

    private InteractionResponse mapToResponse(Interaction interaction) {

        return InteractionResponse.builder()
                .id(interaction.getId())
                .medicineA(interaction.getMedicineA())
                .medicineB(interaction.getMedicineB())
                .severity(interaction.getSeverity())
                .description(interaction.getDescription())
                .build();
    }
}