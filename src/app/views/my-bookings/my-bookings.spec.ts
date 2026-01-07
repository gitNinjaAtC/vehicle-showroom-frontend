import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { Router } from '@angular/router';
import { BehaviorSubject, of } from 'rxjs';

import { MyBookings } from './my-bookings';
import { BookingService } from '../../services/booking.service';
import { AuthService } from '../../services/auth.service';

describe('MyBookings', () => {
  let component: MyBookings;
  let fixture: ComponentFixture<MyBookings>;

  // BookingService mock
  const mockBookingService = {
    getMyBookings: jasmine.createSpy('getMyBookings').and.returnValue(
      of([
        { id: 1, vehicle: 'BMW X5', date: '2025-01-01' },
        { id: 2, vehicle: 'Audi A6', date: '2025-01-02' },
      ])
    ),
  };

  // Router mock (Navbar dependency)
  const mockRouter = {
    navigate: jasmine.createSpy('navigate'),
    url: '/my-bookings',
    events: of(),
  };

  // AuthService mock (Navbar dependency)
  const mockAuthService: Partial<AuthService> = {
    isLoggedIn: jasmine.createSpy('isLoggedIn').and.returnValue(true),
    getCurrentUserName: jasmine.createSpy('getCurrentUserName').and.returnValue('Test User'),
    getAccessToken: jasmine.createSpy('getAccessToken').and.returnValue('fake-token'),
    logout: jasmine.createSpy('logout'),
    currentUserName$: new BehaviorSubject<string>('Test User'),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        MyBookings, // standalone component
        HttpClientTestingModule, // for AuthService HttpClient
      ],
      providers: [
        { provide: BookingService, useValue: mockBookingService },
        { provide: Router, useValue: mockRouter },
        { provide: AuthService, useValue: mockAuthService },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(MyBookings);
    component = fixture.componentInstance;
    fixture.detectChanges(); // triggers ngOnInit + Navbar ngOnInit
  });

  // Component creation
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // Service call on init
  it('should call getMyBookings on init', () => {
    expect(mockBookingService.getMyBookings).toHaveBeenCalled();
  });

  // Data loading success
  it('should load bookings and stop loading', () => {
    expect(component.bookings.length).toBe(2);
    expect(component.loading).toBeFalse();
  });
});
