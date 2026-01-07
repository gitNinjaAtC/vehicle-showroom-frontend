// src/app/admin/pages/overview/overview.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { FormsModule } from '@angular/forms';
import { AdminUserService, User } from '../../../services/admin-user.service';

interface UserStats {
  total: number;
  customer: number;
  sales: number;
}

@Component({
  selector: 'app-overview',
  standalone: true,
  imports: [CommonModule, NgbModule, FormsModule],
  templateUrl: './overview.html',
  styleUrls: ['./overview.css'],
})
export class Overview implements OnInit {
  users: User[] = [];

  userStats: UserStats = {
    total: 0,
    customer: 0,
    sales: 0,
  };

  roles: Array<'Customer' | 'Sales' | 'Admin'> = ['Customer', 'Sales', 'Admin'];

  loading = false;
  error: string | null = null;

  constructor(private adminUserService: AdminUserService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.loading = true;

    this.adminUserService.getUsers().subscribe({
      next: (users) => {
        this.users = users;
        this.calculateStats();
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load users';
        this.loading = false;
      },
    });
  }

  calculateStats(): void {
    this.userStats.total = this.users.length;
    this.userStats.customer = this.users.filter((u) => u.role === 'Customer').length;
    this.userStats.sales = this.users.filter((u) => u.role === 'Sales').length;
  }

  onRoleChange(userId: string, newRole: 'Customer' | 'Sales'): void {
    this.adminUserService.updateUserRole(userId, newRole).subscribe({
      next: () => {
        const user = this.users.find((u) => u.id === userId);
        if (user) {
          user.role = newRole;
          this.calculateStats();
        }
      },
      error: () => {
        alert('Failed to update role');
      },
    });
  }
}
