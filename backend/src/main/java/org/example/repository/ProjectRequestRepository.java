package org.example.repository;

import org.example.model.ProjectRequest;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProjectRequestRepository extends JpaRepository<ProjectRequest, Long> {

}
