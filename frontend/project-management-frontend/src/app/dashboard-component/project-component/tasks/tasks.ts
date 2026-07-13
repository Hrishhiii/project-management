import { Component, input, output } from '@angular/core';
import { Project } from '../../../models/project.model';
import { TaskItem } from "./task-item/task-item";

@Component({
  selector: 'app-tasks',
  imports: [TaskItem],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks {
  project = input.required<Project>();
  back = output();

  goback(){
    this.back.emit();
  }
  
}
