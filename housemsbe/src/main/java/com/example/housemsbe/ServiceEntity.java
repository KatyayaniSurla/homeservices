package com.example.housemsbe ;

import jakarta.persistence.*;
import java.util.List;

@Entity
public class ServiceEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;
    private String name;
    private String category;
    private String description;
    private double basePrice;
    private String icon;

    public ServiceEntity() {}
    

	public ServiceEntity(String name, String category, String description, double basePprice,   String icon,
			List<String> features) {
		super();
		this.name = name;
		this.category = category;
		this.description = description;
		this.basePrice = basePprice;
		this.icon = icon;
	}


	public String getId() {
		return id;
	}


	public void setId(String id) {
		this.id = id;
	}


	public String getName() {
		return name;
	}


	public void setName(String name) {
		this.name = name;
	}


	public String getCategory() {
		return category;
	}


	public void setCategory(String category) {
		this.category = category;
	}


	public String getDescription() {
		return description;
	}


	public void setDescription(String description) {
		this.description = description;
	}


	public double getBasePrice() {
		return basePrice;
	}


	public void setBasePrice(double basePrice) {
		this.basePrice = basePrice;
	}


	public String getIcon() {
		return icon;
	}


	public void setIcon(String icon) {
		this.icon = icon;
	}


	@Override
	public String toString() {
		return "ServiceEntity [id=" + id + ", name=" + name + ", category=" + category + ", description=" + description
				+ ", basePrice=" + basePrice  + ", icon=" + icon +  "]";
	}
    
}
