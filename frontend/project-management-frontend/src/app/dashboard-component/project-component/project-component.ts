import { Component, input, signal } from '@angular/core';
import { Project } from '../../models/project.model';
import { Tasks } from './tasks/tasks';

@Component({
  selector: 'app-project-component',
  imports: [Tasks],
  templateUrl: './project-component.html',
  styleUrl: './project-component.css',
})
export class ProjectComponent {
  projects = input.required<Project[]>();
  selectedProject = signal<Project|null>(null);

  displaytask(project : Project){
    this.selectedProject.set(project);
  }

  goBack(){
    this.selectedProject.set(null);
  }
  

}
