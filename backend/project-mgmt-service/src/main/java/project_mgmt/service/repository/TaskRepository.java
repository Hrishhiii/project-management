package project_mgmt.service.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import project_mgmt.service.entity.Project;

import java.util.UUID;

public interface TaskRepository extends JpaRepository<Project, UUID> {
}
