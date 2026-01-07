import { Component, OnInit } from '@angular/core';
import { Router, RouterModule, NavigationEnd } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.html',
  imports: [RouterModule],
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit {
  isLoggedIn = false;
  isAuthPage = false;
  userName = '';

  constructor(private router: Router, private authService: AuthService) {}

  ngOnInit(): void {
    this.updateNavbarState();

    this.router.events
      .pipe(filter((e) => e instanceof NavigationEnd))
      .subscribe(() => this.updateNavbarState());
  }

  private updateNavbarState() {
    const url = this.router.url;

    this.isAuthPage = url === '/login' || url === '/signup';
    this.isLoggedIn = this.authService.isLoggedIn();
    this.userName = this.authService.getCurrentUserName();
  }

  goToBookings() {
    this.router.navigate(['/my-bookings']);
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
