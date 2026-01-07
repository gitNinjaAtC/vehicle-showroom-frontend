import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookingService } from '../../services/booking.service';
import { Navbar } from '../navbar/navbar';

@Component({
  selector: 'app-my-bookings',
  standalone: true,
  imports: [CommonModule, Navbar],
  templateUrl: './my-bookings.html',
})
export class MyBookings implements OnInit {
  bookings: any[] = [];
  loading = true;

  constructor(private bookingService: BookingService) {}

  ngOnInit(): void {
    this.bookingService.getMyBookings().subscribe({
      next: (data) => {
        this.bookings = data;
        this.loading = false;
      },
      error: () => {
        // alert('Failed to load bookings');
        this.loading = false;
      },
    });
  }
}
