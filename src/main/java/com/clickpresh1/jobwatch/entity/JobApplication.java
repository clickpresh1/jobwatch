package com.clickpresh1.jobwatch.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Entity
@Table(name = "applications")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class JobApplication {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String company;

    @Column(nullable = false)
    private String position;

    private String location;
    private String status = "APPLIED"; // APPLIED, INTERVIEW, OFFER, REJECTED

    private LocalDate appliedDate = LocalDate.now();
    private String notes;

    private String resumeFileName;
    private String resumePath; // stored in uploads/resumes/
}