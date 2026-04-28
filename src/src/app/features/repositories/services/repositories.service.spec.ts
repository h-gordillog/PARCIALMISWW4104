import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { environment } from '../../../../../environments/environment';
import { Repository } from '../models/repository.model';
import { RepositoriesService } from './repositories.service';

describe('RepositoriesService', () => {
  let service: RepositoriesService;
  let httpTestingController: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule]
    });

    service = TestBed.inject(RepositoriesService);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTestingController.verify();
  });

  it('should fetch repositories from environment endpoint', () => {
    const mockRepositories: Repository[] = [
      {
        id: 101,
        name: 'repo-101',
        description: 'Angular project',
        language: 'TypeScript',
        stars: 50,
        createdAt: '2025-01-01',
        ownerId: 1
      }
    ];

    service.getRepositories().subscribe((repositories: Repository[]) => {
      expect(repositories).toEqual(mockRepositories);
    });

    const request = httpTestingController.expectOne(environment.repositoriesApiUrl);
    expect(request.request.method).toBe('GET');
    request.flush(mockRepositories);
  });

  it('should return repository by id', () => {
    const mockRepositories: Repository[] = [
      {
        id: 101,
        name: 'repo-101',
        description: 'Angular project',
        language: 'TypeScript',
        stars: 50,
        createdAt: '2025-01-01',
        ownerId: 1
      },
      {
        id: 102,
        name: 'repo-102',
        description: 'NestJS API',
        language: 'TypeScript',
        stars: 40,
        createdAt: '2025-01-05',
        ownerId: 1
      }
    ];

    service.getRepositoryById(102).subscribe((repository: Repository | undefined) => {
      expect(repository?.id).toBe(102);
      expect(repository?.name).toBe('repo-102');
    });

    const request = httpTestingController.expectOne(environment.repositoriesApiUrl);
    expect(request.request.method).toBe('GET');
    request.flush(mockRepositories);
  });
});
