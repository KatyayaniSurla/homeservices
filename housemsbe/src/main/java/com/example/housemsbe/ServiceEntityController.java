package com.example.housemsbe;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List; 

@RestController
@RequestMapping("/api/services")
@CrossOrigin
public class ServiceEntityController {
    private final ServiceEntityService service;
    public ServiceEntityController(ServiceEntityService service) {
        this.service = service;
    }
    @Autowired
    public ServiceEntityRepository sr;

    @PostMapping
    public ServiceEntity createService(@RequestBody ServiceEntity s) {
        return service.addService(s);
    }
    
    @GetMapping("/{id}")
    public ServiceEntity getServiceById(@PathVariable String id) {
    	return sr.findById(id).get();
    }

    @GetMapping
    public List<ServiceEntity> getAllServices() {
        return service.getAllServices();
    }
    
    @DeleteMapping("/{id}")
    public boolean deleteById(@PathVariable String id) {
    	sr.deleteById(id);
    	return true;
    }
    
}
