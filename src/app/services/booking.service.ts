import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../shared/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class BookingService {
  private apiUrl = `${environment.apiBaseUrl}/bookings`;

  constructor(private http: HttpClient) {}

  createBooking(data: { vehicleId: number; bookingDate: string; bookingTime: string }) {
    return this.http.post(this.apiUrl, data);
  }

  getMyBookings() {
    return this.http.get<any[]>(`${this.apiUrl}/my`);
  }
}
