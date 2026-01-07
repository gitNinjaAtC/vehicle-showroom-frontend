// src/app/admin/pages/vehicles/vehicles.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { FormsModule } from '@angular/forms';
import { AdminVehicleService } from '../../../services/admin-vehicle.service';
import { Vehicle } from '../../../shared/models/vehicle.model';
import { VehicleForm } from '../../../shared/models/vehicle-form.model';
import { createEmptyVehicleForm } from '../../../shared/utils/vehicle.form.util';
import { mapVehicleToForm, mapFormToPayload } from '../../../shared/mapper/vehicle.mapper';

@Component({
  selector: 'app-vehicles',
  standalone: true,
  imports: [CommonModule, NgbModule, FormsModule],
  templateUrl: './vehicles.html',
  styleUrls: ['./vehicles.css'],
})
export class Vehicles implements OnInit {
  vehicles: Vehicle[] = [];

  showAddForm = false;
  isEditMode = false;
  editingVehicleId: number | null = null;

  vehicleForm: VehicleForm = createEmptyVehicleForm();

  constructor(private adminVehicleService: AdminVehicleService) {}

  ngOnInit(): void {
    this.loadVehicles();
  }

  loadVehicles(): void {
    this.adminVehicleService.getAllVehicles().subscribe({
      next: (data) => (this.vehicles = data),
      error: (err) => console.error('Failed to load vehicles', err),
    });
  }

  toggleAddForm(): void {
    this.showAddForm = !this.showAddForm;

    if (this.showAddForm === false) {
      this.resetFormState();
    }
  }

  editVehicle(vehicle: Vehicle): void {
    this.isEditMode = true;
    this.editingVehicleId = vehicle.id;
    this.showAddForm = true;

    this.vehicleForm = mapVehicleToForm(vehicle);
  }

  submitVehicle(): void {
    if (!this.vehicleForm.name) return;

    const payload = mapFormToPayload(this.vehicleForm);

    const request$ =
      this.isEditMode && this.editingVehicleId !== null
        ? this.adminVehicleService.updateVehicle(this.editingVehicleId, payload)
        : this.adminVehicleService.addVehicle(payload);

    request$.subscribe({
      next: () => this.afterSubmit(),
      error: (err) => console.error('Submit failed', err),
    });
  }

  deleteVehicle(id: number): void {
    if (!confirm('Are you sure you want to delete this vehicle?')) return;

    this.adminVehicleService.deleteVehicle(id).subscribe({
      next: () => this.loadVehicles(),
      error: (err) => console.error('Delete failed', err),
    });
  }

  afterSubmit(): void {
    this.loadVehicles();
    this.resetFormState();
    this.showAddForm = false;
  }

  resetFormState(): void {
    this.vehicleForm = createEmptyVehicleForm();
    this.isEditMode = false;
    this.editingVehicleId = null;
  }
}
