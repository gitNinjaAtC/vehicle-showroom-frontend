import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VehicleFilterComponent } from './vehicle-filter';

describe('VehicleFilter', () => {
  let component: VehicleFilterComponent;
  let fixture: ComponentFixture<VehicleFilterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VehicleFilterComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(VehicleFilterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should filter vehicles by name', () => {
    component.vehicles = [
      { id: 1, name: 'BMW', images: [] } as any,
      { id: 2, name: 'Audi', images: [] } as any,
    ];

    component.search = 'bmw';
    component.applyFilters();

    component.filtered.subscribe((result) => {
      expect(result.length).toBe(1);
      expect(result[0].name).toBe('BMW');
    });
  });

  it('should sort vehicles by price low to high', () => {
    component.vehicles = [
      { id: 1, name: 'A', price: 500, images: [] } as any,
      { id: 2, name: 'B', price: 200, images: [] } as any,
    ];

    component.sort = 'pricelow';
    component.applyFilters();

    component.filtered.subscribe((result) => {
      expect(result[0].price).toBe(200);
    });
  });

  it('should filter vehicles by stock status (instock, soldout, all)', () => {
    component.vehicles = [
      { id: 1, name: 'BMW', inStock: true, images: [] } as any,
      { id: 2, name: 'Audi', inStock: false, images: [] } as any,
      { id: 3, name: 'Tesla', inStock: true, images: [] } as any,
    ];

    // IN STOCK
    component.stock = 'instock';
    component.applyFilters();

    component.filtered.subscribe((result) => {
      expect(result.length).toBe(2);
      expect(result.every((v) => v.inStock)).toBeTrue();
    });

    // SOLD OUT
    component.stock = 'soldout';
    component.applyFilters();

    component.filtered.subscribe((result) => {
      expect(result.length).toBe(1);
      expect(result[0].inStock).toBeFalse();
    });

    // ALL
    component.stock = 'all';
    component.applyFilters();

    component.filtered.subscribe((result) => {
      expect(result.length).toBe(3);
    });
  });
});
