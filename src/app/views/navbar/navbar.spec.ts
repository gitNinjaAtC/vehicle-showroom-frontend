import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Navbar } from './navbar';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { Subject } from 'rxjs';
import { NavigationEnd } from '@angular/router';

describe('Navbar', () => {
  let component: Navbar;
  let fixture: ComponentFixture<Navbar>;

  let authServiceSpy: jasmine.SpyObj<AuthService>;
  let routerSpy: any;
  let routerEvents$: Subject<any>;

  beforeEach(async () => {
    authServiceSpy = jasmine.createSpyObj('AuthService', [
      'isLoggedIn',
      'getCurrentUserName',
      'logout',
    ]);

    routerEvents$ = new Subject();

    routerSpy = {
      url: '/showroom',
      events: routerEvents$.asObservable(),
      navigate: jasmine.createSpy('navigate'),
    };

    await TestBed.configureTestingModule({
      imports: [Navbar],
      providers: [
        { provide: AuthService, useValue: authServiceSpy },
        { provide: Router, useValue: routerSpy },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Navbar);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should detect auth page (login)', () => {
    routerSpy.url = '/login';
    authServiceSpy.isLoggedIn.and.returnValue(false);
    authServiceSpy.getCurrentUserName.and.returnValue('');

    component.ngOnInit();

    expect(component.isAuthPage).toBeTrue();
  });

  it('should detect non-auth page', () => {
    routerSpy.url = '/showroom';
    authServiceSpy.isLoggedIn.and.returnValue(true);
    authServiceSpy.getCurrentUserName.and.returnValue('Purushottam');

    component.ngOnInit();

    expect(component.isAuthPage).toBeFalse();
    expect(component.isLoggedIn).toBeTrue();
    expect(component.userName).toBe('Purushottam');
  });

  it('should update state on navigation end', () => {
    authServiceSpy.isLoggedIn.and.returnValue(true);
    authServiceSpy.getCurrentUserName.and.returnValue('User');

    component.ngOnInit();

    routerSpy.url = '/login';
    routerEvents$.next(new NavigationEnd(1, '/login', '/login'));

    expect(component.isAuthPage).toBeTrue();
  });

  it('should logout and navigate to login', () => {
    component.logout();

    expect(authServiceSpy.logout).toHaveBeenCalled();
    expect(routerSpy.navigate).toHaveBeenCalledWith(['/login']);
  });
});
