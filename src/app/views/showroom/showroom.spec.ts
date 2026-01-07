import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { BehaviorSubject, of } from 'rxjs';

import { ShowroomListComponent } from './showroom';
import { VehicleService } from '../../services/vehicle.service';
import { AuthService } from '../../services/auth.service';

describe('ShowroomListComponent', () => {
  let component: ShowroomListComponent;
  let fixture: ComponentFixture<ShowroomListComponent>;

  //  Mock VehicleService
  const mockVehicleService = {
    getVehicles: jasmine.createSpy('getVehicles').and.returnValue(
      of([
        { id: 1, brand: 'BMW', model: 'X5', price: 5000000 },
        { id: 2, brand: 'Audi', model: 'A6', price: 4500000 },
      ])
    ),
  };

  //  FULL Router mock (Navbar depends on this)
  const mockRouter = {
    navigate: jasmine.createSpy('navigate'),
    url: '/', // REQUIRED
    events: of(), // REQUIRED for events.pipe()
  };

  //  FULL AuthService mock (Navbar depends on this)
  const mockAuthService: Partial<AuthService> = {
    isLoggedIn: jasmine.createSpy('isLoggedIn').and.returnValue(true),
    getCurrentUserName: jasmine.createSpy('getCurrentUserName').and.returnValue('Test User'),
    getAccessToken: jasmine.createSpy('getAccessToken').and.returnValue('fake-token'),
    logout: jasmine.createSpy('logout'),
    currentUserName$: new BehaviorSubject<string>('Test User'),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShowroomListComponent, HttpClientTestingModule],
      providers: [
        { provide: VehicleService, useValue: mockVehicleService },
        { provide: Router, useValue: mockRouter },
        { provide: AuthService, useValue: mockAuthService },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ShowroomListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges(); // triggers Navbar + Showroom ngOnInit
  });

  //  Component creation
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  //  Data loading
  it('should load vehicles on init', () => {
    expect(mockVehicleService.getVehicles).toHaveBeenCalled();
    expect(component.vehicles.length).toBe(2);
    expect(component.displayedVehicles.length).toBeGreaterThan(0);
  });

  //  Navigation
  it('should navigate to vehicle detail page', () => {
    component.viewDetails(5);
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/vehicle', 5]);
  });
});
