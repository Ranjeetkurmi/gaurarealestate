package com.gaura.crm.property;

import jakarta.persistence.*;

@Entity
@Table(name = "properties")
public class PropertyListing {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String title, type, furnishing, location, bhk, ownerName, ownerPhone, availability;
    private Integer sizeSqft;
    private Double rent;
    @Column(length = 2000)
    private String description;
    @Column(length = 3000)
    private String mediaUrls;

    public PropertyListing() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long v) {
        id = v;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String v) {
        title = v;
    }

    public String getType() {
        return type;
    }

    public void setType(String v) {
        type = v;
    }

    public String getFurnishing() {
        return furnishing;
    }

    public void setFurnishing(String v) {
        furnishing = v;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String v) {
        location = v;
    }

    public String getBhk() {
        return bhk;
    }

    public void setBhk(String v) {
        bhk = v;
    }

    public String getOwnerName() {
        return ownerName;
    }

    public void setOwnerName(String v) {
        ownerName = v;
    }

    public String getOwnerPhone() {
        return ownerPhone;
    }

    public void setOwnerPhone(String v) {
        ownerPhone = v;
    }

    public String getAvailability() {
        return availability;
    }

    public void setAvailability(String v) {
        availability = v;
    }

    public Integer getSizeSqft() {
        return sizeSqft;
    }

    public void setSizeSqft(Integer v) {
        sizeSqft = v;
    }

    public Double getRent() {
        return rent;
    }

    public void setRent(Double v) {
        rent = v;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String v) {
        description = v;
    }

    public String getMediaUrls() {
        return mediaUrls;
    }

    public void setMediaUrls(String v) {
        mediaUrls = v;
    }
}
