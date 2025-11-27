package com.example.housemsbe ;

import org.springframework.stereotype.Service;
import java.util.List; 

@Service
public class UserService {
    private final UserRepository repo;
    public UserService(UserRepository repo) {
        this.repo = repo;
    }

    public User addUser(User user) {
        return repo.save(user);
    }
    
    public boolean deleteUser(String id) {
    	repo.deleteById(id);
    	return true;
    }

    public List<User> getAllUsers() {
        return repo.findAll();
    }
}
