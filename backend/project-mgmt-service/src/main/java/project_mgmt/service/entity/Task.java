package project_mgmt.service.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import project_mgmt.service.entity.enums.Priority;
import project_mgmt.service.entity.enums.TaskStatus;

import java.util.UUID;

@Getter
@Setter
@Entity
@Table(name = "Task")
public class Task {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false, length = 100)
    private String title;

    @Enumerated(EnumType.STRING)
    private TaskStatus status;

    @Enumerated(EnumType.STRING)
    private Priority priority;

    @Column(length = 100)
    private String description;

    @ManyToOne
    @JoinColumn(name = "project_id")
    private Project project;

}
