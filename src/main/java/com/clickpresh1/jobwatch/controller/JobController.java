package com.clickpresh1.jobwatch.controller;

import com.clickpresh1.jobwatch.entity.JobApplication;
import com.clickpresh1.jobwatch.repository.JobApplicationRepository;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;

@RestController
@RequestMapping("/api/jobs")
@CrossOrigin(origins = "http://localhost:8080")
public class JobController {

    private final JobApplicationRepository repo;
    private static final String UPLOAD_DIR = "uploads/resumes/";

    public JobController(JobApplicationRepository repo) {
        this.repo = repo;
        try { Files.createDirectories(Paths.get(UPLOAD_DIR)); }
        catch (Exception ignored) {}
    }

    @GetMapping
    public List<JobApplication> getAll() {
        return repo.findAll();
    }

    @PostMapping
    public JobApplication create(
            @RequestParam String company,
            @RequestParam String position,
            @RequestParam(required = false) String location,
            @RequestParam(required = false) String notes,
            @RequestParam(required = false) MultipartFile resume) throws Exception {

        String fileName = null;
        if (resume != null && !resume.isEmpty()) {
            fileName = System.currentTimeMillis() + "_" + resume.getOriginalFilename();
            Files.write(Paths.get(UPLOAD_DIR + fileName), resume.getBytes());
        }

        JobApplication app = JobApplication.builder()
                .company(company).position(position).location(location)
                .notes(notes)
                .resumeFileName(resume != null ? resume.getOriginalFilename() : null)
                .resumePath(fileName)
                .build();

        return repo.save(app);
    }

    @PutMapping("/{id}/status")
    public JobApplication updateStatus(@PathVariable Long id, @RequestBody String status) {
        JobApplication app = repo.findById(id).orElseThrow();
        app.setStatus(status.toUpperCase());
        return repo.save(app);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        repo.deleteById(id);
    }
}