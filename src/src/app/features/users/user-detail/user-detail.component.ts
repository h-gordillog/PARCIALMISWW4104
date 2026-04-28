import { Component, EventEmitter, Input, Output } from '@angular/core';

import { Repository } from '../../repositories/models/repository.model';
import { User } from '../models/user.model';

@Component({
  selector: 'app-user-detail',
  templateUrl: './user-detail.component.html'
})
export class UserDetailComponent {
  @Input() selectedUser: User | null = null;
  @Input() associatedRepositories: Repository[] = [];
  @Output() closeDetail = new EventEmitter<void>();

  onClose(): void {
    this.closeDetail.emit();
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
}
