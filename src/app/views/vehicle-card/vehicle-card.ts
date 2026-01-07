import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbCarouselModule } from '@ng-bootstrap/ng-bootstrap';
import { Vehicle } from '../../shared/models/vehicle.model';
import { PricePipe } from '../../shared/pipes/price.pipe';

@Component({
  selector: 'app-vehicle-card',
  standalone: true,
  imports: [CommonModule, NgbCarouselModule, PricePipe],
  templateUrl: './vehicle-card.html',
  styleUrls: ['./vehicle-card.css'],
})
export class VehicleCardComponent {
  @Input({ required: true }) vehicle!: Vehicle;

  @Output() view = new EventEmitter<number>();

  viewDetails() {
    this.view.emit(this.vehicle.id);
  }
}
