import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ProjectRequest } from '../models/project-request.model';

@Injectable({
  providedIn: 'root'
})
export class ProjectRequestService {
  private apiUrl = 'http://localhost:8080/api/requests';

  constructor(private http: HttpClient) {}

  getRequests(): Observable<ProjectRequest[]> {
    return this.http.get<ProjectRequest[]>(this.apiUrl);
  }

  createRequest(formData: FormData): Observable<any> {
    return this.http.post(this.apiUrl, formData);
  }
}