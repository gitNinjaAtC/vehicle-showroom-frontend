// src/app/admin/layouts/admin-layout/admin-layout.component.ts
import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { Sidebar } from '../sidebar/sidebar';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, NgbModule, Sidebar],
  templateUrl: './admin-layout.html',
  styleUrls: ['./admin-layout.css'],
})
export class AdminLayout implements OnInit {
  sidebarOpen = true;
  activeTab = 'overview';

  private auth = inject(AuthService);
  constructor(private router: Router) {}

  ngOnInit(): void {
    this.auth.setUserFromToken();
  }

  toggleSidebar(): void {
    this.sidebarOpen = !this.sidebarOpen;
  }

  onTabChange(tab: string): void {
    this.activeTab = tab;
    this.router.navigate(['/admin', tab]);
  }

  getHeaderTitle(): string {
    const titles: { [key: string]: string } = {
      overview: 'Overview',
      bookings: 'Booking Approvals',
      vehicles: 'Vehicles',
    };
    return titles[this.activeTab] || 'Admin Panel';
  }
}
