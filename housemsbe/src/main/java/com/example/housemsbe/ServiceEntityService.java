package com.example.housemsbe ;

import org.springframework.stereotype.Service;
import java.util.List; 

@Service
public class ServiceEntityService {
    private final ServiceEntityRepository repo;
    public ServiceEntityService(ServiceEntityRepository repo) {
        this.repo = repo;
    }

    public ServiceEntity addService(ServiceEntity s) {
        return repo.save(s);
    }

    public List<ServiceEntity> getAllServices() {
        return repo.findAll();
    }
}
