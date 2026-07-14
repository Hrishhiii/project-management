package project_mgmt.service.dto;

import lombok.Data;
import project_mgmt.service.entity.enums.Priority;
import project_mgmt.service.entity.enums.TaskStatus;

import java.util.UUID;
@Data
public class TaskResponseDTO {
    private UUID id;
    private UUID projectId;
    private String title;
    private String description;
    private Priority priority;
    private TaskStatus status;
}
