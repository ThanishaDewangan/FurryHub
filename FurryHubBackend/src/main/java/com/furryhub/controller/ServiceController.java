package com.furryhub.controller;

import com.furryhub.model.Service;
import com.furryhub.repository.ServiceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/services")
@CrossOrigin(origins = "*", maxAge = 3600)
public class ServiceController {
    @Autowired
    private ServiceRepository serviceRepository;

    @GetMapping
    public List<Service> getAllServices() {
        return serviceRepository.findByActiveTrue();
    }

    @GetMapping("/{serviceId}")
    public Service getService(@PathVariable Long serviceId) {
        return serviceRepository.findById(serviceId)
                .orElseThrow(() -> new RuntimeException("Service not found"));
    }

    @GetMapping("/category/{category}")
    public List<Service> getServicesByCategory(@PathVariable String category) {
        return serviceRepository.findByCategory(category);
    }
}
