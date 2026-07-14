package project_mgmt.service.dto;

import lombok.Data;
import project_mgmt.service.entity.enums.Priority;
import project_mgmt.service.entity.enums.ProjectStatus;

@Data
public class ProjectRequestDTO {

    private String name;
    private String description;
    private ProjectStatus status;
    private Priority priority;
}
