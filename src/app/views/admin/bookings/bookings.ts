// src/app/admin/pages/bookings/bookings.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { FormsModule } from '@angular/forms';
import { AdminBookingService } from '../../../services/admin-booking.service';

interface Booking {
  id: number;
  user: string;
  vehicle: string;
  bookingDate: string;
  bookingTime: string;
  status: 'Pending' | 'Confirmed' | 'Cancelled';
}

@Component({
  selector: 'app-bookings',
  standalone: true,
  imports: [CommonModule, NgbModule, FormsModule],
  templateUrl: './bookings.html',
  styleUrls: ['./bookings.css'],
})
export class Bookings implements OnInit {
  bookings: Booking[] = [];

  constructor(private adminBookingService: AdminBookingService) {}

  ngOnInit(): void {
    this.adminBookingService.getBookings().subscribe({
      next: (response) => {
        // console.log('Bookings API response:', response);

        // TEMP: assign directly (we'll map properly next)
        this.bookings = response.map((b: any) => ({
          id: b.id,
          user: b.userName ?? b.user?.fullName ?? 'N/A',
          vehicle: b.vehicleName ?? b.vehicle?.name ?? 'N/A',
          bookingDate: b.bookingDate,
          bookingTime: b.bookingTime,
          status: b.status,
        }));
      },
      error: (err) => {
        console.error('Error loading bookings:', err);
      },
    });
  }

  get pendingCount(): number {
    return this.bookings.filter((b) => b.status === 'Pending').length;
  }

  approveBooking(bookingId: number): void {
    this.adminBookingService.approveBooking(bookingId).subscribe({
      next: () => {
        const booking = this.bookings.find((b) => b.id === bookingId);
        if (booking) {
          booking.status = 'Confirmed';
        }
      },
      error: (err) => {
        console.error('Approve failed', err);
      },
    });
  }

  rejectBooking(bookingId: number): void {
    this.adminBookingService.rejectBooking(bookingId).subscribe({
      next: () => {
        const booking = this.bookings.find((b) => b.id === bookingId);
        if (booking) {
          booking.status = 'Cancelled';
        }
      },
      error: (err) => {
        console.error('Reject failed', err);
      },
    });
  }

  getStatusBadgeClass(status: string): string {
    switch (status) {
      case 'Confirmed':
        return 'bg-success';
      case 'Pending':
        return 'bg-warning text-dark';
      case 'Cancelled':
        return 'bg-danger';
      default:
        return 'bg-secondary';
    }
  }
}
