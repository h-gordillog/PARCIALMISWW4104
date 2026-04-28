import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { environment } from '../../../../../environments/environment';
import { User } from '../models/user.model';
import { UsersService } from './users.service';

describe('UsersService', () => {
  let service: UsersService;
  let httpTestingController: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule]
    });

    service = TestBed.inject(UsersService);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTestingController.verify();
  });

  it('should fetch users from environment endpoint', () => {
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
      }
    ];

    service.getUsers().subscribe((users: User[]) => {
      expect(users).toEqual(mockUsers);
    });

    const request = httpTestingController.expectOne(environment.usersApiUrl);
    expect(request.request.method).toBe('GET');
    request.flush(mockUsers);
  });
});
