package com.example.housemsbe;
//package com.example.demo.repository;

//import com.example.demo.model.Professional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProfessionalRepository extends JpaRepository<Professional, String> {
    Professional findByEmail(String email);
}

