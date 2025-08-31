package com.furryhub.controller;

import com.furryhub.dto.ApiResponse;
import com.furryhub.dto.BookingRequest;
import com.furryhub.exception.ResourceNotFoundException;
import com.furryhub.model.Booking;
import com.furryhub.model.Pet;
import com.furryhub.model.Service;
import com.furryhub.model.User;
import com.furryhub.repository.BookingRepository;
import com.furryhub.repository.PetRepository;
import com.furryhub.repository.ServiceRepository;
import com.furryhub.repository.UserRepository;
import com.furryhub.security.UserPrincipal;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;
import java.util.List;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "*", maxAge = 3600)
public class BookingController {
    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PetRepository petRepository;

    @Autowired
    private ServiceRepository serviceRepository;

    @GetMapping
    public List<Booking> getUserBookings(@AuthenticationPrincipal UserPrincipal userPrincipal) {
        return bookingRepository.findByUserIdOrderByCreatedAtDesc(userPrincipal.getId());
    }

    @PostMapping
    public Booking createBooking(@Valid @RequestBody BookingRequest bookingRequest,
                                 @AuthenticationPrincipal UserPrincipal userPrincipal) {
        User user = userRepository.findById(userPrincipal.getId())
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userPrincipal.getId()));

        Pet pet = petRepository.findById(bookingRequest.getPetId())
                .orElseThrow(() -> new ResourceNotFoundException("Pet", "id", bookingRequest.getPetId()));

        Service service = serviceRepository.findById(bookingRequest.getServiceId())
                .orElseThrow(() -> new ResourceNotFoundException("Service", "id", bookingRequest.getServiceId()));

        if (!pet.getOwner().getId().equals(userPrincipal.getId())) {
            throw new ResourceNotFoundException("Pet", "id", bookingRequest.getPetId());
        }

        Booking booking = new Booking();
        booking.setUser(user);
        booking.setPet(pet);
        booking.setService(service);
        booking.setBookingDate(bookingRequest.getBookingDate());
        booking.setTotalPrice(service.getPrice());
        booking.setNotes(bookingRequest.getNotes());

        return bookingRepository.save(booking);
    }

    @GetMapping("/{bookingId}")
    public Booking getBooking(@PathVariable Long bookingId,
                              @AuthenticationPrincipal UserPrincipal userPrincipal) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Booking", "id", bookingId));

        if (!booking.getUser().getId().equals(userPrincipal.getId())) {
            throw new ResourceNotFoundException("Booking", "id", bookingId);
        }

        return booking;
    }

    @PutMapping("/{bookingId}/cancel")
    public ResponseEntity<?> cancelBooking(@PathVariable Long bookingId,
                                           @AuthenticationPrincipal UserPrincipal userPrincipal) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException("Booking", "id", bookingId));

        if (!booking.getUser().getId().equals(userPrincipal.getId())) {
            throw new ResourceNotFoundException("Booking", "id", bookingId);
        }

        booking.setStatus(Booking.BookingStatus.CANCELLED);
        bookingRepository.save(booking);

        return ResponseEntity.ok(new ApiResponse(true, "Booking cancelled successfully"));
    }
}
