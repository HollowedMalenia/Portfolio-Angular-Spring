package org.example.service;

import org.example.model.ProjectRequest;
import org.example.repository.ProjectRequestRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProjectRequestService {

    @Autowired
    private ProjectRequestRepository repository;

    public ProjectRequest createProjectRequest(ProjectRequest request) {
        return repository.save(request);
    }

    public List<ProjectRequest> getAllProjectRequests() {
        return repository.findAll();
    }
}
