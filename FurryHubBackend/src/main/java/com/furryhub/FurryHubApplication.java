package com.furryhub;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing;

@SpringBootApplication
@EnableJpaAuditing
public class FurryHubApplication {
    public static void main(String[] args) {
        SpringApplication.run(FurryHubApplication.class, args);
    }
}
