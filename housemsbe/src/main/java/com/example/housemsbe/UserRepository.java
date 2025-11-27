package com.example.housemsbe;

import org.springframework.data.jpa.repository.JpaRepository;
//import com.example.housemsbe.model.*;

public interface UserRepository extends JpaRepository<User, String> {}
