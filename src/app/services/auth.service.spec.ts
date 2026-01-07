import { TestBed } from '@angular/core/testing';
import { AuthService } from './auth.service';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { PLATFORM_ID } from '@angular/core';

describe('AuthService', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [AuthService, { provide: PLATFORM_ID, useValue: 'browser' }],
    });

    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
    localStorage.clear();
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.clear();
  });

  // HTTP CALL TESTS

  it('should call login API', () => {
    service.login({ email: 'a@test.com', password: '1234' }).subscribe();

    const req = httpMock.expectOne('http://vehicle-showroom.runasp.net/api/auth/login');
    expect(req.request.method).toBe('POST');
    expect(req.request.withCredentials).toBeTrue();

    req.flush({});
  });

  it('should call signup API', () => {
    service.signup({ email: 'a@test.com', password: '1234' }).subscribe();

    const req = httpMock.expectOne('http://vehicle-showroom.runasp.net/api/auth/signup');
    expect(req.request.method).toBe('POST');

    req.flush({});
  });

  it('should call refresh token API', () => {
    localStorage.setItem('refreshToken', 'refresh-token');

    service.refreshToken().subscribe();

    const req = httpMock.expectOne('http://vehicle-showroom.runasp.net/api/auth/refresh-token');
    expect(req.request.method).toBe('POST');
    expect(req.request.body.refreshToken).toBe('refresh-token');

    req.flush({});
  });

  // TOKEN STORAGE

  it('should save tokens to localStorage', () => {
    service.saveTokens('access123', 'refresh123');

    expect(localStorage.getItem('accessToken')).toBe('access123');
    expect(localStorage.getItem('refreshToken')).toBe('refresh123');
  });

  it('should get access token', () => {
    localStorage.setItem('accessToken', 'token');
    expect(service.getAccessToken()).toBe('token');
  });

  it('should get refresh token', () => {
    localStorage.setItem('refreshToken', 'token');
    expect(service.getRefreshToken()).toBe('token');
  });

  // AUTH STATE

  it('should return true if logged in', () => {
    localStorage.setItem('accessToken', 'token');
    expect(service.isLoggedIn()).toBeTrue();
  });

  it('should return false if not logged in', () => {
    expect(service.isLoggedIn()).toBeFalse();
  });

  it('should clear tokens on logout', () => {
    localStorage.setItem('accessToken', 'a');
    localStorage.setItem('refreshToken', 'r');

    service.logout();

    expect(localStorage.getItem('accessToken')).toBeNull();
    expect(localStorage.getItem('refreshToken')).toBeNull();
  });

  // JWT PARSING

  it('should extract user name from token', () => {
    const payload = btoa(JSON.stringify({ name: 'Purushottam' }));
    const token = `header.${payload}.signature`;

    localStorage.setItem('accessToken', token);

    expect(service.getCurrentUserName()).toBe('Purushottam');
  });

  it('should extract role from token', () => {
    const payload = btoa(JSON.stringify({ role: 'Admin' }));
    const token = `header.${payload}.signature`;

    localStorage.setItem('accessToken', token);

    expect(service.getUserRole()).toBe('Admin');
  });

  it('should return null for invalid token', () => {
    localStorage.setItem('accessToken', 'invalid.token');

    expect(service.getUserRole()).toBeNull();
    expect(service.getCurrentUserName()).toBe('');
  });
});
