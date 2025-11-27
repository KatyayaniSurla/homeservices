package com.example.housemsbe;


import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BookingRepository extends JpaRepository<Booking, String> {
    List<Booking> findByUserId(String userId);
    List<Booking> findByProfessionalId(String professionalId);
    List<Booking> findByServiceId(String serviceId);
}
