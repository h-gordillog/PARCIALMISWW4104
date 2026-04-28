import { ComponentFixture, TestBed } from '@angular/core/testing';

import { User } from '../models/user.model';
import { UserDetailComponent } from './user-detail.component';

describe('UserDetailComponent', () => {
  let component: UserDetailComponent;
  let fixture: ComponentFixture<UserDetailComponent>;

  const mockUser: User = {
    id: 1,
    username: 'user1',
    name: 'User One',
    email: 'user1@mail.com',
    avatarUrl: 'https://i.pravatar.cc/150?img=1',
    role: 'admin',
    location: 'Bogotá',
    repoIds: [101, 102]
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UserDetailComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(UserDetailComponent);
    component = fixture.componentInstance;
  });

  it('should not render detail panel when selectedUser is null', () => {
    component.selectedUser = null;
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('[data-testid="user-detail-panel"]')).toBeNull();
  });

  it('should render selected user details', () => {
    component.selectedUser = mockUser;
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const detailPanel = compiled.querySelector('[data-testid="user-detail-panel"]');

    expect(detailPanel).toBeTruthy();
    expect(detailPanel?.textContent).toContain('User One');
    expect(detailPanel?.textContent).toContain('user1@mail.com');
  });

  it('should emit closeDetail when close button is clicked', () => {
    component.selectedUser = mockUser;
    fixture.detectChanges();
    spyOn(component.closeDetail, 'emit');

    const compiled = fixture.nativeElement as HTMLElement;
    const closeButton = compiled.querySelector('[data-testid="close-detail-btn"]') as HTMLButtonElement;

    closeButton.click();

    expect(component.closeDetail.emit).toHaveBeenCalled();
  });

  it('should return correct role badge classes', () => {
    expect(component.getRoleBadgeClass('admin')).toBe('text-bg-danger');
    expect(component.getRoleBadgeClass('developer')).toBe('text-bg-success');
    expect(component.getRoleBadgeClass('designer')).toBe('text-bg-warning');
    expect(component.getRoleBadgeClass('other')).toBe('text-bg-secondary');
  });
});
