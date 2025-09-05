import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProjectService} from '../../services/project.service';
import { Project } from '../../models/project.model';
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home {
  projects: Project[] = [];

  constructor(private projectService: ProjectService) {}

  ngOnInit() {
    this.projectService.getProjects().subscribe({
      next: (data) => this.projects = data,
      error: (err) => console.error('Error getting projects:', err)
    });
  }
}
