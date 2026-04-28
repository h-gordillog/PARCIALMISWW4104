import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { of } from 'rxjs';

import { Repository } from '../models/repository.model';
import { RepositoriesService } from '../services/repositories.service';
import { RepositoryListComponent } from './repository-list.component';

describe('RepositoryListComponent', () => {
  let component: RepositoryListComponent;
  let fixture: ComponentFixture<RepositoryListComponent>;
  let repositoriesServiceSpy: jasmine.SpyObj<RepositoriesService>;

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
      description: 'Backend service',
      language: 'Java',
      stars: 40,
      createdAt: '2025-01-05',
      ownerId: 1
    }
  ];

  beforeEach(async () => {
    repositoriesServiceSpy = jasmine.createSpyObj<RepositoriesService>('RepositoriesService', ['getRepositories']);
    repositoriesServiceSpy.getRepositories.and.returnValue(of(mockRepositories));

    await TestBed.configureTestingModule({
      imports: [RouterTestingModule],
      declarations: [RepositoryListComponent],
      providers: [{ provide: RepositoriesService, useValue: repositoriesServiceSpy }]
    }).compileComponents();

    fixture = TestBed.createComponent(RepositoryListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should load repositories on init', () => {
    expect(repositoriesServiceSpy.getRepositories).toHaveBeenCalled();
    expect(component.repositories.length).toBe(2);
    expect(component.filteredRepositories.length).toBe(2);
  });

  it('should render repository cards with needed fields', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const cards = compiled.querySelectorAll('[data-testid="repository-card"]');

    expect(cards.length).toBe(2);
    expect(cards[0].textContent).toContain('repo-101');
    expect(cards[0].textContent).toContain('Angular project');
    expect(cards[0].textContent).toContain('TypeScript');
    expect(cards[0].textContent).toContain('50');
  });

  it('should filter repositories by text', () => {
    component.onFilterChange('java');

    expect(component.filteredRepositories.length).toBe(1);
    expect(component.filteredRepositories[0].name).toBe('repo-102');
  });

  it('should apply different badge colors by language', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const badges = compiled.querySelectorAll('[data-testid="repository-language-badge"]');

    expect(badges[0].classList.contains('text-bg-primary')).toBeTrue();
    expect(badges[1].classList.contains('text-bg-warning')).toBeTrue();
  });

  it('should render a detail route link for each repository', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const links = compiled.querySelectorAll('[data-testid="repository-detail-link"]');

    expect(links.length).toBe(2);
    expect((links[0] as HTMLAnchorElement).getAttribute('ng-reflect-router-link')).toContain('/repositories,101');
  });
});
