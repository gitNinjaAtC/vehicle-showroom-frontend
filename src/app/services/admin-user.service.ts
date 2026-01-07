import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../shared/environments/environment';

export interface User {
  id: string;
  fullName: string;
  email: string;
  role: 'Customer' | 'Sales' | 'Admin';
}

@Injectable({
  providedIn: 'root',
})
export class AdminUserService {
  private readonly apiUrl = `${environment.apiBaseUrl}/admin/users`;

  constructor(private http: HttpClient) {}

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl);
  }

  updateUserRole(userId: string, role: 'Customer' | 'Sales' | 'Admin') {
    return this.http.put(`${this.apiUrl}/${userId}/role`, { role });
  }
}
