import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VehicleCardComponent } from './vehicle-card';
import { Vehicle } from '../../shared/models/vehicle.model';

describe('VehicleCard', () => {
  let component: VehicleCardComponent;
  let fixture: ComponentFixture<VehicleCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VehicleCardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(VehicleCardComponent);
    component = fixture.componentInstance;

    component.vehicle = {
      id: 1,
      name: 'BMW X5',
      images: ['img1.jpg'],
      price: 5000000,
      inStock: true,
    } as Vehicle;

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
