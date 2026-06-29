import { Component, signal } from '@angular/core';
import { PROJECTS } from '../../dummy-projects';
import { ProjectComponent } from "./project-component/project-component";
import { AddProject } from './add-project/add-project';
import { Project } from '../models/project.model';

@Component({
  selector: 'app-dashboard-component',
  imports: [ProjectComponent,AddProject],
  templateUrl: './dashboard-component.html',
  styleUrl: './dashboard-component.css',
})
export class DashboardComponent {
  projects = PROJECTS;
  showAddProjects = signal(false)

  get activeProjectsCount(){
    return this.projects.filter((project) => project.status === 'Active').length;
  }

  projectAdded(project : Project){
      this.projects = [...this.projects,project];
  }

  openAddProject(){
    this.showAddProjects.set(true);
  }
}
