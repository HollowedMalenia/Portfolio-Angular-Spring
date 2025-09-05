package org.example.controller;

import org.example.model.ProjectRequest;
import org.example.service.ProjectRequestService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.*;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/requests")
@CrossOrigin(origins = "http://localhost:4200")
public class ProjectRequestController {

    @Autowired
    private ProjectRequestService service;

    private static final String UPLOAD_DIRECTORY = "src/main/resources/uploads/";

    @PostMapping
    public ProjectRequest createProjectRequest(@RequestParam String title,
                                               @RequestParam String technologies,
                                               @RequestParam String description,
                                               @RequestParam LocalDate deadline,
                                               @RequestParam(required = false) MultipartFile[] files) throws IOException {
        String fileName = null;

        if (files != null && files.length > 0) {
            Files.createDirectories(Paths.get(UPLOAD_DIRECTORY));
            for (MultipartFile file : files) {
                if (!file.isEmpty()) {
                    fileName = System.currentTimeMillis() + "_" + file.getOriginalFilename();
                    Files.copy(file.getInputStream(), Paths.get(UPLOAD_DIRECTORY).resolve(fileName),
                            StandardCopyOption.REPLACE_EXISTING);
                }
            }
        }

        ProjectRequest request = new ProjectRequest(null, title, technologies, description, deadline, fileName);
        return service.createProjectRequest(request);
    }

    @GetMapping
    public List<ProjectRequest> getAllProjectRequests() {
        return service.getAllProjectRequests();
    }
}