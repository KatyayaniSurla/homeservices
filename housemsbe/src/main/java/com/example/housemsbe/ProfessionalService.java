package com.example.housemsbe ;
//package com.example.demo.service;

//import com.example.demo.model.Professional;
//import com.example.demo.repository.ProfessionalRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ProfessionalService {

    @Autowired
    private ProfessionalRepository professionalRepository;

    public List<Professional> getAllProfessionals() {
        return professionalRepository.findAll();
    }

    public Optional<Professional> getProfessionalById(String id) {
        return professionalRepository.findById(id);
    }

    public Professional addProfessional(Professional professional) {
        return professionalRepository.save(professional);
    }

    public Professional updateProfessional(String id, Professional updatedProfessional) {
        if (professionalRepository.existsById(id)) {
            updatedProfessional.setId(id);
            return professionalRepository.save(updatedProfessional);
        }
        return null;
    }

    public boolean deleteProfessional(String id) {
        if (professionalRepository.existsById(id)) {
            professionalRepository.deleteById(id);
            return true;
        }
        return false;
    }
}
