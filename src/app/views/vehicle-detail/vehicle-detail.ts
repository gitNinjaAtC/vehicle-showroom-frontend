import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { NgbCarouselModule } from '@ng-bootstrap/ng-bootstrap';
import { VehicleService } from '../../services/vehicle.service';
import type { Vehicle } from '../../shared/models/vehicle.model';
import { Navbar } from '../navbar/navbar';
import { Footer } from '../footer/footer';
import { PricePipe } from '../../shared/pipes/price.pipe';

@Component({
  selector: 'app-vehicle-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, NgbCarouselModule, Navbar, Footer, PricePipe],
  templateUrl: './vehicle-detail.html',
  styleUrls: ['./vehicle-detail.css'],
})
export class VehicleDetailComponent implements OnInit {
  vehicle: Vehicle | null = null;
  loading = true;

  specsKeys: string[] = [];
  dimsKeys: string[] = [];
  featuresList: string[] = [];

  specEntries: { key: string; value: string }[] = [];
  dimEntries: { key: string; value: string }[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private vehicleService: VehicleService
  ) {}

  ngOnInit(): void {
    this.loadVehicle();
  }

  private loadVehicle() {
    this.loading = true;

    const idParam = this.route.snapshot.paramMap.get('id');
    const id = idParam ? Number(idParam) : NaN;

    if (isNaN(id)) {
      this.handleNotFound();
      return;
    }

    this.vehicleService.getVehicleById(id).subscribe({
      next: (v) => {
        if (v) {
          this.vehicle = v;
          console.log('VEHICLE LOADED (API):', v);
          this.prepareTemplateArrays(v);
        } else {
          this.handleNotFound();
        }
      },
      error: (err) => {
        console.error('Error loading vehicle detail:', err);
        this.handleNotFound();
      },
      complete: () => {
        this.loading = false;
      },
    });
  }

  private handleNotFound() {
    this.vehicle = null;
    this.clearTemplateArrays();
    this.loading = false;
  }

  private prepareTemplateArrays(v: Vehicle) {
    // specifications
    if (v.specification && typeof v.specification === 'object') {
      this.specsKeys = Object.keys(v.specification);
      this.specEntries = this.specsKeys.map((k) => {
        const raw = (v.specification as any)[k];
        return { key: k, value: raw == null || raw === '' ? '-' : String(raw) };
      });
    } else {
      const fallbackSpecs: Record<string, string> = {
        engine: '-',
        power: '-',
        torque: '-',
        mileage: '-',
        fuelType: '-',
        transmission: '-',
        bodyType: '-',
      };
      (v as any).specification = fallbackSpecs;
      this.specsKeys = Object.keys(fallbackSpecs);
      this.specEntries = this.specsKeys.map((k) => ({ key: k, value: fallbackSpecs[k] }));
    }

    // dimensions
    if (v.dimension && typeof v.dimension === 'object') {
      this.dimsKeys = Object.keys(v.dimension);
      this.dimEntries = this.dimsKeys.map((k) => {
        const raw = (v.dimension as any)[k];
        return { key: k, value: raw == null || raw === '' ? '-' : String(raw) };
      });
    } else {
      const fallbackDims: Record<string, string> = {
        length: '-',
        width: '-',
        height: '-',
        wheelbase: '-',
        bootSpace: '-',
      };
      (v as any).dimension = fallbackDims;
      this.dimsKeys = Object.keys(fallbackDims);
      this.dimEntries = this.dimsKeys.map((k) => ({ key: k, value: fallbackDims[k] }));
    }

    // features
    if (Array.isArray(v.features) && v.features.length > 0) {
      this.featuresList = v.features;
    } else {
      this.featuresList = ['Feature details not available'];
      (v as any).features = this.featuresList;
    }
  }

  private clearTemplateArrays() {
    this.specsKeys = [];
    this.dimsKeys = [];
    this.featuresList = [];
    this.specEntries = [];
    this.dimEntries = [];
  }

  getSpec(key: string): string {
    if (!this.vehicle || !this.vehicle.specification) return '-';
    const v = (this.vehicle.specification as any)[key];
    return v == null || v === '' ? '-' : String(v);
  }

  back() {
    this.router.navigate(['/showroom']);
  }

  contactUs() {
    alert('Contact us: showroom@example.com | +91-XXXXXXXXX');
  }

  booking() {
    const vehicleId = this.route.snapshot.paramMap.get('id');
    this.router.navigate(['/book', vehicleId]);
  }
}
