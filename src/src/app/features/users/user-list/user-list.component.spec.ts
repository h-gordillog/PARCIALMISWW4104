import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { User } from '../models/user.model';
import { UsersService } from '../services/users.service';
import { UserListComponent } from './user-list.component';

describe('UserListComponent', () => {
  let component: UserListComponent;
  let fixture: ComponentFixture<UserListComponent>;
  let usersServiceSpy: jasmine.SpyObj<UsersService>;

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

  beforeEach(async () => {
    usersServiceSpy = jasmine.createSpyObj<UsersService>('UsersService', ['getUsers']);
    usersServiceSpy.getUsers.and.returnValue(of(mockUsers));

    await TestBed.configureTestingModule({
      declarations: [UserListComponent],
      providers: [{ provide: UsersService, useValue: usersServiceSpy }]
    }).compileComponents();

    fixture = TestBed.createComponent(UserListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should load users on init', () => {
    expect(usersServiceSpy.getUsers).toHaveBeenCalled();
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
});
