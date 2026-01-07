import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { BehaviorSubject, of } from 'rxjs';

import { VehicleDetailComponent } from './vehicle-detail';
import { VehicleService } from '../../services/vehicle.service';
import { AuthService } from '../../services/auth.service';

describe('VehicleDetailComponent', () => {
  let component: VehicleDetailComponent;
  let fixture: ComponentFixture<VehicleDetailComponent>;

  // VehicleService mock
  const mockVehicleService = {
    getVehicleById: jasmine.createSpy('getVehicleById').and.returnValue(
      of({
        id: 1,
        name: 'BMW',
        model: 'X5',
        price: 5000000,
        specification: {
          engine: '3.0L',
          power: '335 hp',
        },
        dimension: {
          length: '4922 mm',
          width: '2004 mm',
        },
        features: ['ABS', 'Airbags'],
      })
    ),
  };

  // Router mock (Navbar + Component)
  const mockRouter = {
    navigate: jasmine.createSpy('navigate'),
    url: '/vehicle/1',
    events: of(),
  };

  // ActivatedRoute mock
  const mockActivatedRoute = {
    snapshot: {
      paramMap: {
        get: (key: string) => (key === 'id' ? '1' : null),
      },
    },
  };

  //AuthService mock (Navbar dependency)
  const mockAuthService: Partial<AuthService> = {
    isLoggedIn: jasmine.createSpy('isLoggedIn').and.returnValue(true),
    getCurrentUserName: jasmine.createSpy('getCurrentUserName').and.returnValue('Test User'),
    getAccessToken: jasmine.createSpy('getAccessToken').and.returnValue('fake-token'),
    logout: jasmine.createSpy('logout'),
    currentUserName$: new BehaviorSubject<string>('Test User'),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VehicleDetailComponent, HttpClientTestingModule],
      providers: [
        { provide: VehicleService, useValue: mockVehicleService },
        { provide: Router, useValue: mockRouter },
        { provide: ActivatedRoute, useValue: mockActivatedRoute },
        { provide: AuthService, useValue: mockAuthService },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(VehicleDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges(); // ngOnInit → loadVehicle()
  });

  // Component creation
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  //  API call with route ID
  it('should call getVehicleById with route id', () => {
    expect(mockVehicleService.getVehicleById).toHaveBeenCalledWith(1);
  });

  // Vehicle should be set
  it('should load vehicle data', () => {
    expect(component.vehicle).toBeTruthy();
    expect(component.vehicle?.name).toBe('BMW');
    expect(component.loading).toBeFalse();
  });

  // Back navigation
  it('should navigate back to showroom', () => {
    component.back();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/showroom']);
  });

  // Booking navigation
  it('should navigate to booking page', () => {
    component.booking();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/book', '1']);
  });
});
