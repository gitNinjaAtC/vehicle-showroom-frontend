import { Routes } from '@angular/router';
import { AdminLayout } from './admin-layout/admin-layout';
import { Overview } from './overview/overview';
import { Bookings } from './bookings/bookings';
import { Vehicles } from './vehicles/vehicles';

export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    component: AdminLayout,
    children: [
      { path: 'overview', component: Overview },
      { path: 'bookings', component: Bookings },
      { path: 'vehicles', component: Vehicles },
      { path: '', redirectTo: 'overview', pathMatch: 'full' },
    ],
  },
];
