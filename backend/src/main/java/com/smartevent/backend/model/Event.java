package com.smartevent.backend.model;
import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
@Table(name = "events")
public class Event {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String title;
    
    @Column(length = 1000)
    private String description;
    
    private String date;
    private String location;
    private Double price;
    private String category;
    private String imgUrl;
    private Integer capacity;
    
    private Long organisateurId;
}
