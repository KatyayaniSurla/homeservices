package com.example.housemsbe;

//package com.example.app.model;
//package com.example.app.model;

import jakarta.persistence.*;

@Entity
@Table(name = "bookings")
public class Booking {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    private String userId;
    private String serviceId;
    private String professionalId;
    private String date;
    private String time;
    private String address;
    private String notes;

    @Enumerated(EnumType.STRING)
    private Status status;

    private String createdAt;
    private double price;
    private Double rating;
    private String review;

    public enum Status {
        pending, confirmed, in_progress, completed, cancelled
    }
    

    public Booking() {
		super();
		// TODO Auto-generated constructor stub
	}
	public Booking(String id, String userId, String serviceId, String professionalId, String date, String time,
			String address, String notes, Status status, String createdAt, double price, Double rating, String review) {
		super();
		this.id = id;
		this.userId = userId;
		this.serviceId = serviceId;
		this.professionalId = professionalId;
		this.date = date;
		this.time = time;
		this.address = address;
		this.notes = notes;
		this.status = status;
		this.createdAt = createdAt;
		this.price = price;
		this.rating = rating;
		this.review = review;
	}
	// ---- Getters and Setters ----
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getUserId() { return userId; }
    public void setUserId(String userId) { this.userId = userId; }

    public String getServiceId() { return serviceId; }
    public void setServiceId(String serviceId) { this.serviceId = serviceId; }

    public String getProfessionalId() { return professionalId; }
    public void setProfessionalId(String professionalId) { this.professionalId = professionalId; }

    public String getDate() { return date; }
    public void setDate(String date) { this.date = date; }

    public String getTime() { return time; }
    public void setTime(String time) { this.time = time; }

    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }

    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }

    public Status getStatus() { return status; }
    public void setStatus(Status status) { this.status = status; }

    public String getCreatedAt() { return createdAt; }
    public void setCreatedAt(String createdAt) { this.createdAt = createdAt; }

    public double getPrice() { return price; }
    public void setPrice(double price) { this.price = price; }

    public Double getRating() { return rating; }
    public void setRating(Double rating) { this.rating = rating; }

    public String getReview() { return review; }
    public void setReview(String review) { this.review = review; }
}
