import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { MatTableDataSource } from '@angular/material/table';
import { MatSort } from '@angular/material/sort';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableModule } from '@angular/material/table';
import { MatSortModule } from '@angular/material/sort';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';

import { ProjectRequestService } from '../../services/project-request.service';


@Component({
  selector: 'app-project-request',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatTableModule,
    MatSortModule,
    MatPaginatorModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule
  ],
  templateUrl: './project-request.html',
  styleUrls: ['./project-request.css']
})
export class ProjectRequest implements OnInit {
  requestForm!: FormGroup;
  minDate = new Date().toISOString().split('T')[0];
  dataSource = new MatTableDataSource<any>();
  displayedColumns: string[] = ['title', 'technologies', 'deadline', 'status'];
  files: File[] = [];
  successMessage = '';

  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(private fb: FormBuilder, private requestService: ProjectRequestService) {}

  ngOnInit() {
    this.requestForm = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      technologies: ['', Validators.required],
      deadline: ['', Validators.required]
    });

    this.loadRequests();
  }

  ngAfterViewInit() {
    this.dataSource.sort = this.sort;
    this.dataSource.paginator = this.paginator;
  }

  onFileSelected(event: any) {
    this.files = Array.from(event.target.files);
  }

  submit() {
    if (this.requestForm.invalid) {
      this.requestForm.markAllAsTouched();
      return;
    }

    const formData = new FormData();
    formData.append('title', this.requestForm.value.title);
    formData.append('description', this.requestForm.value.description);
    formData.append('technologies', this.requestForm.value.technologies);
    formData.append('deadline', this.requestForm.value.deadline);

    for (let file of this.files) {
      formData.append('files', file);
    }

    this.requestService.createRequest(formData).subscribe(() => {
      this.successMessage = 'Request submitted successfully!';
      this.requestForm.reset();
      this.files = [];
      this.loadRequests();

      setTimeout(() => this.successMessage = '', 5000);
    });
  }

  loadRequests() {
    this.requestService.getRequests().subscribe(data => {
      this.dataSource.data = data;
    });
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value.trim().toLowerCase();
    this.dataSource.filter = filterValue;
  }
}
