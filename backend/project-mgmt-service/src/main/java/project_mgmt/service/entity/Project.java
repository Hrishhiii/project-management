package project_mgmt.service.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import project_mgmt.service.entity.enums.Priority;
import project_mgmt.service.entity.enums.ProjectStatus;
import java.util.ArrayList;
import java.util.UUID;
import java.util.List;

@Entity
@Getter
@Setter
@Table(name = "projects")
public class Project {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    private String name;

    private String description;

    @Enumerated(EnumType.STRING)
    private ProjectStatus status;

    @Enumerated(EnumType.STRING)
    private Priority priority;

    @OneToMany(mappedBy = "project", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Task> Tasks = new ArrayList<>();
}
