package org.example.model;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
public class ProjectRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;

    private String technologies;

    @Column(length = 2000)
    private String description;

    private LocalDate deadline;

    private String filePath;

    private String status = "Not Started";

    public ProjectRequest() {}

    public ProjectRequest(Long id, String title, String technologies,
                          String description, LocalDate deadline, String filePath) {
        this.id = id;
        this.title = title;
        this.technologies = technologies;
        this.description = description;
        this.deadline = deadline;
        this.filePath = filePath;
        this.status = "Not Started";
    }

    public ProjectRequest(Long id, String title, String technologies,
                          String description, LocalDate deadline, String filePath, String status) {
        this.id = id;
        this.title = title;
        this.technologies = technologies;
        this.description = description;
        this.deadline = deadline;
        this.filePath = filePath;
        this.status = status;
    }

    // Getters e setters ↓↓↓

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getTechnologies() { return technologies; }
    public void setTechnologies(String technologies) { this.technologies = technologies; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public LocalDate getDeadline() { return deadline; }
    public void setDeadline(LocalDate deadline) { this.deadline = deadline; }

    public String getFilePath() { return filePath; }
    public void setFilePath(String filePath) { this.filePath = filePath; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}