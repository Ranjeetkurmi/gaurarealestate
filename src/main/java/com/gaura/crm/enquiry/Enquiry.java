package com.gaura.crm.enquiry;

import jakarta.persistence.*;

import java.time.LocalDate;

@Entity
@Table(name = "enquiries")
public class Enquiry {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String clientName, phone, requirement, location, budget, furnishing, source, status, assignedAgent;
    private LocalDate followUpDate, visitDate;
    @Column(length = 2000)
    private String notes;

    public Enquiry() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long v) {
        id = v;
    }

    public String getClientName() {
        return clientName;
    }

    public void setClientName(String v) {
        clientName = v;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String v) {
        phone = v;
    }

    public String getRequirement() {
        return requirement;
    }

    public void setRequirement(String v) {
        requirement = v;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String v) {
        location = v;
    }

    public String getBudget() {
        return budget;
    }

    public void setBudget(String v) {
        budget = v;
    }

    public String getFurnishing() {
        return furnishing;
    }

    public void setFurnishing(String v) {
        furnishing = v;
    }

    public String getSource() {
        return source;
    }

    public void setSource(String v) {
        source = v;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String v) {
        status = v;
    }

    public String getAssignedAgent() {
        return assignedAgent;
    }

    public void setAssignedAgent(String v) {
        assignedAgent = v;
    }

    public LocalDate getFollowUpDate() {
        return followUpDate;
    }

    public void setFollowUpDate(LocalDate v) {
        followUpDate = v;
    }

    public LocalDate getVisitDate() {
        return visitDate;
    }

    public void setVisitDate(LocalDate v) {
        visitDate = v;
    }

    public String getNotes() {
        return notes;
    }

    public void setNotes(String v) {
        notes = v;
    }
}
