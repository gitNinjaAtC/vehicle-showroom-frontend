import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Injectable({ providedIn: 'root' })
export class AdminGuard implements CanActivate {
  constructor(private auth: AuthService, private router: Router) {}

  canActivate(): boolean {
    if (typeof window === 'undefined') {
      return true;
    }

    // Not logged in
    if (!this.auth.isLoggedIn()) {
      this.router.navigate(['/login']);
      return false;
    }

    // Not admin
    if (this.auth.getUserRole() !== 'Admin') {
      this.router.navigate(['/']); // or /unauthorized
      return false;
    }

    return true;
  }
}
