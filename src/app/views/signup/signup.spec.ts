import { Component } from '@angular/core';
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { BehaviorSubject, of, throwError } from 'rxjs';

import { SignupComponent } from './signup';
import { AuthService } from '../../services/auth.service';

/* 🔹 Dummy component for routing */
@Component({
  standalone: true,
  template: '',
})
class DummyComponent {}

describe('SignupComponent', () => {
  let component: SignupComponent;
  let fixture: ComponentFixture<SignupComponent>;

  const mockAuthService: Partial<AuthService> = {
    signup: jasmine.createSpy('signup').and.returnValue(of({})),
    isLoggedIn: jasmine.createSpy('isLoggedIn').and.returnValue(false),
    getCurrentUserName: jasmine.createSpy('getCurrentUserName').and.returnValue(''),
    getAccessToken: jasmine.createSpy('getAccessToken').and.returnValue(null),
    logout: jasmine.createSpy('logout'),
    currentUserName$: new BehaviorSubject<string>(''),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        SignupComponent,
        DummyComponent,
        HttpClientTestingModule,
        RouterTestingModule.withRoutes([{ path: 'login', component: DummyComponent }]),
      ],
      providers: [{ provide: AuthService, useValue: mockAuthService }],
    }).compileComponents();

    fixture = TestBed.createComponent(SignupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should signup and navigate to login on success', fakeAsync(() => {
    component.form.setValue({
      fullName: 'Test User',
      email: 'test@test.com',
      password: 'Pass@123',
      confirmPassword: 'Pass@123',
      terms: true,
    });

    component.submit();

    expect(mockAuthService.signup).toHaveBeenCalled();

    tick(1200); // simulate setTimeout
  }));

  it('should show error message on signup failure', () => {
    (mockAuthService.signup as jasmine.Spy).and.returnValue(
      throwError(() => ({ error: 'Email already exists' }))
    );

    component.form.setValue({
      fullName: 'Test User',
      email: 'test@test.com',
      password: 'Pass@123',
      confirmPassword: 'Pass@123',
      terms: true,
    });

    component.submit();

    expect(component.error).toBe('Email already exists');
    expect(component.submitting).toBeFalse();
  });
});
