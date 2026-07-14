package project_mgmt.service.dto;

import lombok.Data;
import project_mgmt.service.entity.enums.Priority;
import project_mgmt.service.entity.enums.TaskStatus;

@Data
public class TaskRequestDTO {
    private String title;
    private String description;
    private Priority priority;
    private TaskStatus status;

}
