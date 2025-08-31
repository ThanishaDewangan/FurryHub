package com.furryhub.controller;

import com.furryhub.dto.ApiResponse;
import com.furryhub.dto.PetRequest;
import com.furryhub.exception.ResourceNotFoundException;
import com.furryhub.model.Pet;
import com.furryhub.model.User;
import com.furryhub.repository.PetRepository;
import com.furryhub.repository.UserRepository;
import com.furryhub.security.UserPrincipal;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;
import java.util.List;

@RestController
@RequestMapping("/api/pets")
@CrossOrigin(origins = "*", maxAge = 3600)
public class PetController {
    @Autowired
    private PetRepository petRepository;

    @Autowired
    private UserRepository userRepository;

    @GetMapping
    public List<Pet> getUserPets(@AuthenticationPrincipal UserPrincipal userPrincipal) {
        return petRepository.findByOwnerId(userPrincipal.getId());
    }

    @PostMapping
    public Pet createPet(@Valid @RequestBody PetRequest petRequest,
                         @AuthenticationPrincipal UserPrincipal userPrincipal) {
        User user = userRepository.findById(userPrincipal.getId())
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userPrincipal.getId()));

        Pet pet = new Pet();
        pet.setName(petRequest.getName());
        pet.setType(petRequest.getType());
        pet.setBreed(petRequest.getBreed());
        pet.setAge(petRequest.getAge());
        pet.setWeight(petRequest.getWeight());
        pet.setGender(petRequest.getGender());
        pet.setMedicalHistory(petRequest.getMedicalHistory());
        pet.setNotes(petRequest.getNotes());
        pet.setOwner(user);

        return petRepository.save(pet);
    }

    @GetMapping("/{petId}")
    public Pet getPet(@PathVariable Long petId,
                      @AuthenticationPrincipal UserPrincipal userPrincipal) {
        Pet pet = petRepository.findById(petId)
                .orElseThrow(() -> new ResourceNotFoundException("Pet", "id", petId));

        if (!pet.getOwner().getId().equals(userPrincipal.getId())) {
            throw new ResourceNotFoundException("Pet", "id", petId);
        }

        return pet;
    }

    @PutMapping("/{petId}")
    public Pet updatePet(@PathVariable Long petId,
                         @Valid @RequestBody PetRequest petRequest,
                         @AuthenticationPrincipal UserPrincipal userPrincipal) {
        Pet pet = petRepository.findById(petId)
                .orElseThrow(() -> new ResourceNotFoundException("Pet", "id", petId));

        if (!pet.getOwner().getId().equals(userPrincipal.getId())) {
            throw new ResourceNotFoundException("Pet", "id", petId);
        }

        pet.setName(petRequest.getName());
        pet.setType(petRequest.getType());
        pet.setBreed(petRequest.getBreed());
        pet.setAge(petRequest.getAge());
        pet.setWeight(petRequest.getWeight());
        pet.setGender(petRequest.getGender());
        pet.setMedicalHistory(petRequest.getMedicalHistory());
        pet.setNotes(petRequest.getNotes());

        return petRepository.save(pet);
    }

    @DeleteMapping("/{petId}")
    public ResponseEntity<?> deletePet(@PathVariable Long petId,
                                       @AuthenticationPrincipal UserPrincipal userPrincipal) {
        Pet pet = petRepository.findById(petId)
                .orElseThrow(() -> new ResourceNotFoundException("Pet", "id", petId));

        if (!pet.getOwner().getId().equals(userPrincipal.getId())) {
            throw new ResourceNotFoundException("Pet", "id", petId);
        }

        petRepository.delete(pet);

        return ResponseEntity.ok(new ApiResponse(true, "Pet deleted successfully"));
    }
}
