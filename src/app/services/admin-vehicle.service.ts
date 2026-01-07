// src/app/admin/services/admin-vehicle.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../shared/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class AdminVehicleService {
  private readonly apiUrl = `${environment.apiBaseUrl}/admin/vehicles`;

  constructor(private http: HttpClient) {}

  getAllVehicles(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  getVehicleById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  addVehicle(payload: any): Observable<{ message: string; vehicleId: number }> {
    return this.http.post<{ message: string; vehicleId: number }>(this.apiUrl, payload);
  }

  updateVehicle(id: number, payload: any): Observable<{ message: string }> {
    return this.http.put<{ message: string }>(`${this.apiUrl}/${id}`, payload);
  }

  deleteVehicle(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.apiUrl}/${id}`);
  }
}
