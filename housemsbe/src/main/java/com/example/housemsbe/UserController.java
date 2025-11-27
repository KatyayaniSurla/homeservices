package com.example.housemsbe ;

import org.springframework.web.bind.annotation.*;
import java.util.List; 

@RestController
@RequestMapping("/api/users")
@CrossOrigin
public class UserController {
    private final UserService service;
    public UserController(UserService service) {
        this.service = service;
    }

    @PostMapping
    public User createUser(@RequestBody User user) {
    	System.out.println(user);
        return service.addUser(user);
    }
    
    @DeleteMapping("/{id}")
    public boolean deleteUser(@PathVariable String id) {
    	return service.deleteUser(id);
    }

    @GetMapping
    public List<User> getAllUsers() {
        return service.getAllUsers();
    }
}
