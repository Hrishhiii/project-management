package project_mgmt.service.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import project_mgmt.service.entity.Task;

import java.util.UUID;

public interface ProjectRepository extends JpaRepository<Task, UUID> {
}
