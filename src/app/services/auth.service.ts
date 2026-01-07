import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { isPlatformBrowser } from '@angular/common';
import { BehaviorSubject } from 'rxjs';
import { environment } from '../shared/environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = `${environment.apiBaseUrl}/auth`;
  private isBrowser: boolean;

  constructor(private http: HttpClient, @Inject(PLATFORM_ID) platformId: object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  login(data: any) {
    return this.http.post<any>(`${this.apiUrl}/login`, data, { withCredentials: true });
  }

  signup(data: any) {
    return this.http.post(`${this.apiUrl}/signup`, data);
  }

  refreshToken() {
    if (!this.isBrowser) return this.http.post<any>('noop', {});
    return this.http.post<any>(`${this.apiUrl}/refresh-token`, {
      refreshToken: this.getRefreshToken(),
    });
  }

  saveTokens(accessToken: string, refreshToken: string) {
    if (!this.isBrowser) return;

    localStorage.setItem('accessToken', accessToken);
    localStorage.setItem('refreshToken', refreshToken);
  }

  getAccessToken(): string | null {
    if (!this.isBrowser) return null;
    return localStorage.getItem('accessToken');
  }

  getRefreshToken(): string | null {
    if (!this.isBrowser) return null;
    return localStorage.getItem('refreshToken');
  }

  currentUserName$ = new BehaviorSubject<string>('');

  setUserFromToken() {
    this.currentUserName$.next(this.getCurrentUserName());
  }

  isLoggedIn(): boolean {
    if (!this.isBrowser) return false;
    return !!this.getAccessToken();
  }
  logout() {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
  }

  getCurrentUserName(): string {
    const token = this.getAccessToken();
    if (!token) return '';

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.name || payload.email || 'User';
    } catch {
      return '';
    }
  }

  getUserRole(): string | null {
    if (!this.isBrowser) return null;

    const token = this.getAccessToken();
    if (!token) return null;

    try {
      const parts = token.split('.');
      if (parts.length !== 3) return null;

      const payload = JSON.parse(atob(parts[1]));

      return (
        payload.role ||
        payload.Role ||
        payload['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'] ||
        null
      );
    } catch {
      return null;
    }
  }
}
