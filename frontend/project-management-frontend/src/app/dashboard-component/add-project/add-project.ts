import { Component, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Project } from '../../models/project.model';
@Component({
  selector: 'app-add-project',
  imports: [FormsModule],
  templateUrl: './add-project.html',
  styleUrl: './add-project.css',
})
export class AddProject {
  projectName = '';
  projectdescription = '';
  projectstatus: '' | 'Active' | 'On Hold' | 'Completed' = '';
  projectpriority: '' | 'Low' | 'Medium' | 'High' = '';
  close = output();
  add = output<Project>();
  onSubmit() {
  if (!this.projectstatus || !this.projectpriority) {
    return;
  }

  this.add.emit({
    id: Date.now(),
    name: this.projectName,
    description: this.projectdescription,
    status: this.projectstatus,
    priority: this.projectpriority,
    tasks: [],
  });

  this.close.emit();
}
}
