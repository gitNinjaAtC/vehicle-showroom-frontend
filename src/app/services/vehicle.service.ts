// src/app/services/vehicle.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import type { Vehicle } from '../shared/models/vehicle.model';
import { map } from 'rxjs/operators';
import { environment } from '../shared/environments/environment';

@Injectable({ providedIn: 'root' })
export class VehicleService {
  // Backend API base URL
  private readonly apiUrl = `${environment.apiBaseUrl}/vehicles`;

  constructor(private http: HttpClient) {}

  // Get all vehicles
  getVehicles(): Observable<Vehicle[]> {
    return this.http.get<Vehicle[]>(this.apiUrl);
  }

  // Get vehicle by id
  getVehicleById(id: number): Observable<Vehicle> {
    return this.http.get<Vehicle>(`${this.apiUrl}/${id}`);
  }
}
