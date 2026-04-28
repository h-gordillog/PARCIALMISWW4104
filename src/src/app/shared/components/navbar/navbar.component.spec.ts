import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';

import { NavbarComponent } from './navbar.component';

describe('NavbarComponent', () => {
  let component: NavbarComponent;
  let fixture: ComponentFixture<NavbarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RouterTestingModule],
      declarations: [NavbarComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(NavbarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render users and repositories links', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const usersLink = compiled.querySelector('a.nav-link[routerLink="/users"]');
    const repositoriesLink = compiled.querySelector('a.nav-link[routerLink="/repositories"]');

    expect(usersLink?.textContent).toContain('Users');
    expect(repositoriesLink?.textContent).toContain('Repositories');
  });
});
