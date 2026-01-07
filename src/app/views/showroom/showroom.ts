import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbCarouselModule } from '@ng-bootstrap/ng-bootstrap';
import { Router } from '@angular/router';
import { VehicleService } from '../../services/vehicle.service';
import type { Vehicle } from '../../shared/models/vehicle.model';
import { Navbar } from '../navbar/navbar';
import { Footer } from '../footer/footer';
import { VehicleFilterComponent } from '../vehicle-filter/vehicle-filter';
import { VehicleCardComponent } from '../vehicle-card/vehicle-card';

@Component({
  selector: 'app-showroom',
  standalone: true,
  imports: [
    CommonModule,
    NgbCarouselModule,
    Navbar,
    Footer,
    VehicleFilterComponent,
    VehicleCardComponent,
  ],
  templateUrl: './showroom.html',
  styleUrls: ['./showroom.css'],
})
export class ShowroomListComponent implements OnInit, OnDestroy {
  vehicles: Vehicle[] = [];
  displayedVehicles: Vehicle[] = [];
  filteredVehicles: Vehicle[] = [];
  currentlyShowing = 0;
  vehiclesPerLoad = 3;
  isLoading = true;
  private readonly onScrollBound = this.onWindowScroll.bind(this);

  constructor(private router: Router, private vehicleService: VehicleService) {}

  // LOAD DATA FROM API
  ngOnInit(): void {
    this.isLoading = true;
    this.vehicleService.getVehicles().subscribe({
      next: (list) => {
        if (Array.isArray(list)) {
          this.vehicles = list;
          this.filteredVehicles = list;
        }
        this.resetDisplay();
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Failed to load vehicles', err);
        this.resetDisplay();
        this.isLoading = false;
      },
    });

    if (typeof window !== 'undefined' && window.addEventListener) {
      window.addEventListener('scroll', this.onScrollBound);
    }
  }

  ngOnDestroy(): void {
    if (typeof window !== 'undefined' && window.removeEventListener) {
      window.removeEventListener('scroll', this.onScrollBound);
    }
  }

  onVehiclesFiltered(list: Vehicle[]) {
    this.filteredVehicles = list;
    this.resetDisplay();
  }

  private showVehicles() {
    const next = this.filteredVehicles.slice(
      this.currentlyShowing,
      this.currentlyShowing + this.vehiclesPerLoad
    );

    if (next.length === 0) return;

    this.displayedVehicles = this.displayedVehicles.concat(next);
    this.currentlyShowing += next.length;
  }

  private resetDisplay() {
    this.displayedVehicles = [];
    this.currentlyShowing = 0;
    this.showVehicles();
  }

  private onWindowScroll() {
    if (typeof window === 'undefined') return;
    const nearBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 300;
    if (nearBottom) {
      this.showVehicles();
    }
  }

  viewDetails(id: number) {
    this.router.navigate(['/vehicle', id]);
  }
}
