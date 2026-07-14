package project_mgmt.service.dto;

import lombok.Data;
import project_mgmt.service.entity.enums.Priority;
import project_mgmt.service.entity.enums.ProjectStatus;

import java.util.List;
import java.util.UUID;

@Data
public class ProjectResponseDTO {
    private UUID id;
    private String name;
    private String description;
    private ProjectStatus status;
    private Priority priority;
    private List<TaskResponseDTO> tasks;
}
