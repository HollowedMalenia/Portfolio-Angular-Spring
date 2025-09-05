import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjectRequest } from './project-request';

describe('ProjectRequest', () => {
  let component: ProjectRequest;
  let fixture: ComponentFixture<ProjectRequest>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectRequest]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProjectRequest);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
