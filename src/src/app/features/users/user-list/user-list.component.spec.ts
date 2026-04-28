import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { of } from 'rxjs';

import { Repository } from '../../repositories/models/repository.model';
import { RepositoriesService } from '../../repositories/services/repositories.service';
import { User } from '../models/user.model';
import { UserDetailComponent } from '../user-detail/user-detail.component';
import { UsersService } from '../services/users.service';
import { UserListComponent } from './user-list.component';

describe('UserListComponent', () => {
  let component: UserListComponent;
  let fixture: ComponentFixture<UserListComponent>;
  let usersServiceSpy: jasmine.SpyObj<UsersService>;
  let repositoriesServiceSpy: jasmine.SpyObj<RepositoriesService>;

  const mockUsers: User[] = [
    {
      id: 1,
      username: 'user1',
      name: 'User One',
      email: 'user1@mail.com',
      avatarUrl: 'https://i.pravatar.cc/150?img=1',
      role: 'admin',
      location: 'Bogotá',
      repoIds: [101, 102]
    },
    {
      id: 2,
      username: 'dev2',
      name: 'User Two',
      email: 'user2@mail.com',
      avatarUrl: 'https://i.pravatar.cc/150?img=2',
      role: 'developer',
      location: 'Medellín',
      repoIds: [103]
    }
  ];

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

  beforeEach(async () => {
    usersServiceSpy = jasmine.createSpyObj<UsersService>('UsersService', ['getUsers']);
    usersServiceSpy.getUsers.and.returnValue(of(mockUsers));
    repositoriesServiceSpy = jasmine.createSpyObj<RepositoriesService>('RepositoriesService', ['getRepositories']);
    repositoriesServiceSpy.getRepositories.and.returnValue(of(mockRepositories));

    await TestBed.configureTestingModule({
      imports: [RouterTestingModule],
      declarations: [UserListComponent, UserDetailComponent],
      providers: [
        { provide: UsersService, useValue: usersServiceSpy },
        { provide: RepositoriesService, useValue: repositoriesServiceSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(UserListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should load users on init', () => {
    expect(usersServiceSpy.getUsers).toHaveBeenCalled();
    expect(repositoriesServiceSpy.getRepositories).toHaveBeenCalled();
    expect(component.filteredUsers.length).toBe(2);
  });

  it('should filter users by text', () => {
    component.onFilterChange('medellín');

    expect(component.filteredUsers.length).toBe(1);
    expect(component.filteredUsers[0].username).toBe('dev2');
  });

  it('should render user cards', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const cards = compiled.querySelectorAll('[data-testid="user-card"]');

    expect(cards.length).toBe(2);
  });

  it('should apply a different badge color by role', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const roleBadges = compiled.querySelectorAll('[data-testid="user-card"] .badge');

    expect(roleBadges[0].classList.contains('text-bg-danger')).toBeTrue();
    expect(roleBadges[1].classList.contains('text-bg-success')).toBeTrue();
  });

  it('should open user detail panel when clicking on view detail button', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const firstButton = compiled.querySelectorAll('[data-testid="view-detail-btn"]')[0] as HTMLButtonElement;

    firstButton.click();
    fixture.detectChanges();

    const detailPanel = compiled.querySelector('[data-testid="user-detail-panel"]');
    expect(component.selectedUser?.id).toBe(1);
    expect(detailPanel).toBeTruthy();
    expect(detailPanel?.textContent).toContain('User One');
  });

  it('should close user detail panel when clicking close button', () => {
    component.openUserDetail(mockUsers[0]);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const closeButton = compiled.querySelector('[data-testid="close-detail-btn"]') as HTMLButtonElement;

    closeButton.click();
    fixture.detectChanges();

    expect(component.selectedUser).toBeNull();
    expect(compiled.querySelector('[data-testid="user-detail-panel"]')).toBeNull();
  });

  it('should render associated repositories with view repo links', () => {
    component.openUserDetail(mockUsers[0]);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const associatedRepoItems = compiled.querySelectorAll('[data-testid="associated-repo-item"]');
    const viewRepoButtons = compiled.querySelectorAll('[data-testid="view-repo-btn"]');

    expect(associatedRepoItems.length).toBe(2);
    expect(associatedRepoItems[0].textContent).toContain('repo-101');
    expect(viewRepoButtons.length).toBe(2);
  });
});
