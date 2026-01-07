import { Routes } from '@angular/router';
import { LoginComponent } from './views/login/login';
import { SignupComponent } from './views/signup/signup';
import { LandingPage } from './views/landing/landing';
import { VehicleDetailComponent } from './views/vehicle-detail/vehicle-detail';
import { AuthGuard } from './shared/guards/auth.guard';
import { AdminGuard } from './shared/guards/admin.guard';

export const routes: Routes = [
  { path: '', component: LandingPage },

  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },

  {
    path: 'showroom',
    loadComponent: () => import('./views/showroom/showroom').then((m) => m.ShowroomListComponent),
    canActivate: [AuthGuard],
  },

  {
    path: 'vehicle/:id',
    component: VehicleDetailComponent,
    canActivate: [AuthGuard],
  },

  {
    path: 'book/:id',
    loadComponent: () => import('./views/booking-form/booking-form').then((m) => m.BookingForm),
    canActivate: [AuthGuard],
  },

  {
    path: 'my-bookings',
    loadComponent: () => import('./views/my-bookings/my-bookings').then((m) => m.MyBookings),
    canActivate: [AuthGuard],
  },
  {
    path: 'admin',
    loadChildren: () => import('./views/admin/admin.routes').then((m) => m.ADMIN_ROUTES),
    canActivate: [AdminGuard],
  },

  {
    path: '**',
    redirectTo: '',
  },
];
