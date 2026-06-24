import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from "./sidebar-component/sidebar-component";
import { DashboardComponent } from './dashboard-component/dashboard-component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SidebarComponent,DashboardComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
