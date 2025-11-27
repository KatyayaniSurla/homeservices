package com.example.housemsbe;

//package com.example.app.service;

import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;

    public BookingService(BookingRepository bookingRepository) {
        this.bookingRepository = bookingRepository;
    }

    public Booking createBooking(Booking booking) {
        return bookingRepository.save(booking);
    }

    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    public Optional<Booking> getBookingById(String id) {
        return bookingRepository.findById(id);
    }

    public List<Booking> getBookingsByUserId(String userId) {
        return bookingRepository.findByUserId(userId);
    }

    public List<Booking> getBookingsByProfessionalId(String professionalId) {
        return bookingRepository.findByProfessionalId(professionalId);
    }

    public Booking updateBooking(String id, Booking updatedBooking) {
        return bookingRepository.findById(id).map(existing -> {
            existing.setStatus(updatedBooking.getStatus());
            existing.setNotes(updatedBooking.getNotes());
            existing.setRating(updatedBooking.getRating());
            existing.setReview(updatedBooking.getReview());
            existing.setPrice(updatedBooking.getPrice());
            return bookingRepository.save(existing);
        }).orElse(null);
    }

    public boolean deleteBooking(String id) {
        if (bookingRepository.existsById(id)) {
            bookingRepository.deleteById(id);
            return true;
        }
        return false;
    }
}
