import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { of } from 'rxjs';

import { Repository } from '../models/repository.model';
import { RepositoriesService } from '../services/repositories.service';
import { RepositoryDetailComponent } from './repository-detail.component';

describe('RepositoryDetailComponent', () => {
  let component: RepositoryDetailComponent;
  let fixture: ComponentFixture<RepositoryDetailComponent>;
  let repositoriesServiceSpy: jasmine.SpyObj<RepositoriesService>;

  const mockRepository: Repository = {
    id: 101,
    name: 'repo-101',
    description: 'Angular project',
    language: 'TypeScript',
    stars: 50,
    createdAt: '2025-01-01',
    ownerId: 1
  };

  beforeEach(async () => {
    repositoriesServiceSpy = jasmine.createSpyObj<RepositoriesService>('RepositoriesService', ['getRepositoryById']);
    repositoriesServiceSpy.getRepositoryById.and.returnValue(of(mockRepository));

    await TestBed.configureTestingModule({
      declarations: [RepositoryDetailComponent],
      providers: [
        { provide: RepositoriesService, useValue: repositoriesServiceSpy },
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: convertToParamMap({ id: '101' })
            }
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(RepositoryDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should load repository by route id on init', () => {
    expect(repositoriesServiceSpy.getRepositoryById).toHaveBeenCalledWith(101);
    expect(component.repository?.id).toBe(101);
  });

  it('should render repository details', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.textContent).toContain('repo-101');
    expect(compiled.textContent).toContain('Angular project');
    expect(compiled.textContent).toContain('TypeScript');
    expect(compiled.textContent).toContain('50');
  });
});
