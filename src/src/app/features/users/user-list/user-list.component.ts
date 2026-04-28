import { Component, OnInit } from '@angular/core';

import { Repository } from '../../repositories/models/repository.model';
import { RepositoriesService } from '../../repositories/services/repositories.service';
import { User } from '../models/user.model';
import { UsersService } from '../services/users.service';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html'
})
export class UserListComponent implements OnInit {
  users: User[] = [];
  repositories: Repository[] = [];
  selectedUserRepositories: Repository[] = [];
  filteredUsers: User[] = [];
  selectedUser: User | null = null;
  filterTerm = '';

  constructor(
    private readonly usersService: UsersService,
    private readonly repositoriesService: RepositoriesService
  ) {}

  ngOnInit(): void {
    this.usersService.getUsers().subscribe((users: User[]) => {
      this.users = users;
      this.applyFilter();
    });

    this.repositoriesService.getRepositories().subscribe((repositories: Repository[]) => {
      this.repositories = repositories;
      this.updateSelectedUserRepositories();
    });
  }

  onFilterChange(value: string): void {
    this.filterTerm = value;
    this.applyFilter();
  }

  openUserDetail(user: User): void {
    this.selectedUser = user;
    this.updateSelectedUserRepositories();
  }

  closeUserDetail(): void {
    this.selectedUser = null;
    this.selectedUserRepositories = [];
  }

  getRoleBadgeClass(role: string): string {
    const normalizedRole = role.toLowerCase();

    if (normalizedRole === 'admin') {
      return 'text-bg-danger';
    }

    if (normalizedRole === 'developer') {
      return 'text-bg-success';
    }

    if (normalizedRole === 'designer') {
      return 'text-bg-warning';
    }

    return 'text-bg-secondary';
  }

  private applyFilter(): void {
    const term = this.filterTerm.trim().toLowerCase();

    if (!term) {
      this.filteredUsers = this.users;
      return;
    }

    this.filteredUsers = this.users.filter((user) => {
      const searchableText = [user.username, user.name, user.email, user.role, user.location]
        .join(' ')
        .toLowerCase();

      return searchableText.includes(term);
    });

    if (this.selectedUser && !this.filteredUsers.some((user) => user.id === this.selectedUser?.id)) {
      this.closeUserDetail();
    }
  }

  private updateSelectedUserRepositories(): void {
    if (!this.selectedUser) {
      this.selectedUserRepositories = [];
      return;
    }

    const associatedRepoIds = new Set(this.selectedUser.repoIds);
    this.selectedUserRepositories = this.repositories.filter((repository) => associatedRepoIds.has(repository.id));
  }
}
