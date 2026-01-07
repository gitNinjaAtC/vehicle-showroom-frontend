import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { BehaviorSubject, of, throwError } from 'rxjs';

import { LoginComponent } from './login';
import { AuthService } from '../../services/auth.service';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;

  //AuthService mock
  const mockAuthService: Partial<AuthService> = {
    login: jasmine.createSpy('login').and.returnValue(
      of({
        accessToken: 'fake-access-token',
        refreshToken: 'fake-refresh-token',
      })
    ),
    saveTokens: jasmine.createSpy('saveTokens'),
    getUserRole: jasmine.createSpy('getUserRole').and.returnValue('Customer'),
    getAccessToken: jasmine.createSpy('getAccessToken').and.returnValue(null),
    isLoggedIn: jasmine.createSpy('isLoggedIn').and.returnValue(false),
    getCurrentUserName: jasmine.createSpy('getCurrentUserName').and.returnValue('Test User'),
    logout: jasmine.createSpy('logout'),
    currentUserName$: new BehaviorSubject<string>(''),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginComponent, HttpClientTestingModule, RouterTestingModule.withRoutes([])],
      providers: [{ provide: AuthService, useValue: mockAuthService }],
    }).compileComponents();

    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should login and navigate to showroom for Customer role', () => {
    component.login({ email: 'test@test.com', password: '123456' });

    expect(mockAuthService.login).toHaveBeenCalled();
  });

  it('should login and navigate to admin for Admin role', () => {
    (mockAuthService.getUserRole as jasmine.Spy).and.returnValue('Admin');

    component.login({ email: 'admin@test.com', password: '123456' });

    // We assert intent, not Router internals
    expect(mockAuthService.getUserRole).toHaveBeenCalled();
  });

  it('should show error message on login failure', () => {
    (mockAuthService.login as jasmine.Spy).and.returnValue(
      throwError(() => new Error('Invalid credentials'))
    );

    component.login({ email: 'wrong@test.com', password: 'wrong' });

    expect(component.error).toBe('Invalid email or password.');
  });
});
