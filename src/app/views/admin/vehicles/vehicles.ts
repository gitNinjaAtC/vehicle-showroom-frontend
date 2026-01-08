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
import { HttpClient } from '@angular/common/http';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';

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
  toastMessage = '';
  showToast = false;

  vehicleForm: VehicleForm = createEmptyVehicleForm();

  constructor(
    private adminVehicleService: AdminVehicleService,
    private http: HttpClient,
    private sanitizer: DomSanitizer
  ) {}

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

  showErrorToast(message: string) {
    this.toastMessage = message;
    this.showToast = true;

    setTimeout(() => {
      this.showToast = false;
    }, 3000);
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

  uploadToCloudinary(event: Event) {
    console.log('Upload triggered');

    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) return;

    const files = Array.from(input.files);

    files.forEach((file) => {
      if (!file.type.startsWith('image/')) {
        this.showErrorToast(`"${file.name}" is not an image file`);
        return;
      }

      const maxSizeInMB = 5;
      if (file.size > maxSizeInMB * 1024 * 1024) {
        this.showErrorToast(`"${file.name}" exceeds ${maxSizeInMB}MB size limit`);
        return;
      }

      const formData = new FormData();
      formData.append('file', file);
      formData.append('upload_preset', 'vehicle_images');

      this.http
        .post<any>('https://api.cloudinary.com/v1_1/dt6bvturm/image/upload', formData)
        .subscribe({
          next: (res) => {
            const imageUrl = res.secure_url;

            this.vehicleForm.images = this.vehicleForm.images
              ? `${this.vehicleForm.images},${imageUrl}`
              : imageUrl;
          },
          error: (err) => {
            console.error('Upload failed for', file.name, err);
            this.showErrorToast(`Upload failed for "${file.name}"`);
          },
        });
    });

    // reset input so same files can be selected again
    input.value = '';
  }

  removeImage(index: number) {
    const images = this.vehicleForm.images.split(',');
    images.splice(index, 1);
    this.vehicleForm.images = images.join(',');
  }

  getSafeImageUrl(url: string): SafeUrl {
    return this.sanitizer.bypassSecurityTrustUrl(url);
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
