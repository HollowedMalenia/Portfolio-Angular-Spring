import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Projects } from './pages/projects/projects';
import { ProjectRequest } from './pages/project-request/project-request';
import { ProjectDetails } from './pages/project-details/project-details';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'projects', component: Projects },
    { path: 'project-request', component: ProjectRequest },
    { path: 'project-details/:id', component: ProjectDetails }
];
