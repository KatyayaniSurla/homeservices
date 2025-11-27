package com.example.housemsbe;

//package com.example.demo.model;

import jakarta.persistence.*;
import java.util.List;

@Entity
public class Professional {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    private String email;
    private String name;
    private String role;
    private String phone;

    @ElementCollection
    private List<String> services;

    private double rating;
    private int completedJobs;
    private double hourlyRate;

    private double earnings;

    // Constructors
    public Professional() {}

    public Professional( String email, String name, String role, String phone,
                        List<String> services, double rating, int completedJobs,
                        double hourlyRate, List<String> availability, double earnings) {
//        this.id = id;
        this.email = email;
        this.name = name;
        this.role = role;
        this.phone = phone;
        this.services = services;
        this.rating = rating;
        this.completedJobs = completedJobs;
        this.hourlyRate = hourlyRate;
        this.earnings = earnings;
    }

    // Getters and Setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }

    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }

    public List<String> getServices() { return services; }
    public void setServices(List<String> services) { this.services = services; }

    public double getRating() { return rating; }
    public void setRating(double rating) { this.rating = rating; }

    public int getCompletedJobs() { return completedJobs; }
    public void setCompletedJobs(int completedJobs) { this.completedJobs = completedJobs; }

    public double getHourlyRate() { return hourlyRate; }
    public void setHourlyRate(double hourlyRate) { this.hourlyRate = hourlyRate; }

    public double getEarnings() { return earnings; }
    public void setEarnings(double earnings) { this.earnings = earnings; }
}
