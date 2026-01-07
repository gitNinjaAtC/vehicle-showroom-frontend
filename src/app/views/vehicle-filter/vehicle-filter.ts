import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import type { Vehicle } from '../../shared/models/vehicle.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-vehicle-filter',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './vehicle-filter.html',
})
export class VehicleFilterComponent {
  @Input() vehicles: Vehicle[] = [];
  @Output() filtered = new EventEmitter<Vehicle[]>();

  search = '';
  stock = 'all';
  sort = 'pricelow';
  isLoading = false;

  applyFilters() {
    if (this.isLoading) return;

    this.isLoading = true;

    // Simulate loading delay
    setTimeout(() => {
      console.log('applyFilters called');
      console.log('vehicles:', this.vehicles.length);
      let result = [...this.vehicles];

      // Search
      result = result.filter(
        (v) =>
          (v.name ?? '').toLowerCase().includes(this.search.toLowerCase()) ||
          (v.model ?? '').toLowerCase().includes(this.search.toLowerCase())
      );

      //  Stock filter
      if (this.stock === 'instock') {
        result = result.filter((v) => v.inStock);
      } else if (this.stock === 'soldout') {
        result = result.filter((v) => !v.inStock);
      }

      //  Sorting
      if (this.sort === 'pricelow') {
        result.sort((a, b) => (a.price ?? 0) - (b.price ?? 0));
      } else if (this.sort === 'pricehigh') {
        result.sort((a, b) => (b.price ?? 0) - (a.price ?? 0));
      }

      this.filtered.emit(result);
      this.isLoading = false;
    }, 1000);
  }
}
