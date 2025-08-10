package com.example.demo.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import com.fasterxml.jackson.annotation.JsonIgnore;
import java.util.List;

@Entity
@Table(name = "flats")
public class Flat {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false, unique = true)
    @NotBlank(message = "Flat number is required")
    @Pattern(regexp = "^[A-Z][0-9]{3}$", message = "Flat number must be in format A001, B002, etc.")
    private String number;
    
    @Column(nullable = false)
    @NotBlank(message = "Block is required")
    @Pattern(regexp = "^[A-Z]$", message = "Block must be a single letter")
    private String block;
    
    @Column(nullable = false)
    @Min(value = 1, message = "Floor must be at least 1")
    @Max(value = 50, message = "Floor cannot exceed 50")
    private int floor;
    
    @Column(nullable = false)
    @Min(value = 1, message = "At least 1 resident required")
    @Max(value = 10, message = "Cannot exceed 10 residents")
    private int residents;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    @JsonIgnore
    private User user;

    @OneToMany(mappedBy = "flat", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @JsonIgnore
    private List<MaintenanceBill> maintenanceBills;

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getNumber() { return number; }
    public void setNumber(String number) { this.number = number; }
    public String getBlock() { return block; }
    public void setBlock(String block) { this.block = block; }
    public int getFloor() { return floor; }
    public void setFloor(int floor) { this.floor = floor; }
    public int getResidents() { return residents; }
    public void setResidents(int residents) { this.residents = residents; }
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
    public List<MaintenanceBill> getMaintenanceBills() { return maintenanceBills; }
    public void setMaintenanceBills(List<MaintenanceBill> maintenanceBills) { this.maintenanceBills = maintenanceBills; }
}
