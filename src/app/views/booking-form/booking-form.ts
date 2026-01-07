import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BookingService } from '../../services/booking.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Navbar } from '../navbar/navbar';

@Component({
  selector: 'app-booking-form',
  standalone: true,
  imports: [FormsModule, CommonModule, Navbar],
  templateUrl: './booking-form.html',
})
export class BookingForm implements OnInit {
  vehicleId!: number;
  bookingTime!: string;
  bookingDate!: string;
  minDate!: string;
  maxDate!: string;
  timeSlots: string[] = [];

  constructor(
    private route: ActivatedRoute,
    private bookingService: BookingService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.generateTimeSlots();
    const today = new Date();

    // LOCAL date
    this.minDate = this.formatDate(today);

    const max = new Date();
    max.setDate(today.getDate() + 30);
    this.maxDate = this.formatDate(max);

    this.vehicleId = Number(this.route.snapshot.paramMap.get('id'));
  }

  private formatDate(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate() + 1).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  generateTimeSlots() {
    // Generate hourly time slots from 10 AM to 6 PM
    const slots = [];
    for (let hour = 10; hour <= 18; hour++) {
      const timeString = `${hour.toString().padStart(2, '0')}:00`;
      slots.push(timeString);
    }
    this.timeSlots = slots;
  }

  selectTime(time: string) {
    this.bookingTime = time;
  }

  getFormattedTime(time: string): string {
    if (!time) return '';
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
    return `${displayHour}:${minutes} ${ampm}`;
  }

  submitBooking() {
    const payload = {
      vehicleId: this.vehicleId,
      bookingDate: this.bookingDate,
      bookingTime: this.bookingTime,
    };

    this.bookingService.createBooking(payload).subscribe({
      next: () => {
        alert('Booking successful!');
        this.router.navigate(['/my-bookings']);
      },
      error: (err) => {
        console.error('Booking error:', err);
        alert(JSON.stringify(err.error));
      },
    });
  }
}
