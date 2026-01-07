import {
  Component,
  Input,
  Output,
  EventEmitter,
  OnInit,
  Inject,
  PLATFORM_ID,
  inject,
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { AuthService } from '../../../services/auth.service';
import { Router } from '@angular/router';

interface MenuItem {
  id: string;
  label: string;
  icon: string;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sidebar.html',
  styleUrls: ['./sidebar.css'],
})
export class Sidebar implements OnInit {
  @Input() sidebarOpen = true;
  @Input() activeTab = 'overview';

  @Output() toggleSidebar = new EventEmitter<void>();
  @Output() tabChange = new EventEmitter<string>();

  isBrowser = false;
  isMobile = false;

  menuItems: MenuItem[] = [
    { id: 'overview', label: 'Overview', icon: 'person-fill' },
    { id: 'bookings', label: 'Booking Approvals', icon: 'calendar-check' },
    { id: 'vehicles', label: 'Vehicles', icon: 'car-front-fill' },
  ];

  private auth = inject(AuthService);
  private router = inject(Router);

  adminName$ = this.auth.currentUserName$;

  constructor(@Inject(PLATFORM_ID) platformId: object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngOnInit(): void {
    if (this.isBrowser) {
      this.isMobile = window.innerWidth < 768;
    }
  }

  onToggleSidebar(): void {
    this.toggleSidebar.emit();
  }

  onMenuItemClick(item: MenuItem): void {
    this.tabChange.emit(item.id);

    // Auto-collapse on mobile
    if (this.isMobile) {
      this.toggleSidebar.emit();
    }
  }

  onLogout(): void {
    this.auth.logout();
    this.auth.currentUserName$.next('');
    this.router.navigate(['./login']);
  }
}
