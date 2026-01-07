import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { isPlatformBrowser } from '@angular/common';

@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {
  private isBrowser: boolean;

  constructor(
    private authService: AuthService,
    private router: Router,
    @Inject(PLATFORM_ID) platformId: object
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  canActivate(route: ActivatedRouteSnapshot): boolean {
    //  SSR phase → allow navigation (NO redirect)
    if (!this.isBrowser) {
      return true;
    }

    const token = this.authService.getAccessToken();

    // Not logged in → redirect
    if (!token) {
      this.router.navigate(['/login']);
      return false;
    }

    // Optional role check
    const allowedRoles = route.data?.['roles'];
    const userRole = this.authService.getUserRole();

    if (allowedRoles && userRole && !allowedRoles.includes(userRole)) {
      // Logged in but not authorized
      this.router.navigate(['/login']); // later → /unauthorized
      return false;
    }

    return true;
  }
}
