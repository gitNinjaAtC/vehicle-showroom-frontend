import { Injectable } from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpErrorResponse,
} from '@angular/common/http';
import { Observable, catchError, switchMap, throwError } from 'rxjs';
import { AuthService } from '../../services/auth.service';

@Injectable()
export class JwtInterceptor implements HttpInterceptor {
  constructor(private authService: AuthService) {}

  intercept(req: HttpRequest<any>, next: HttpHandler) {
    if (req.url.includes('api.cloudinary.com')) {
      return next.handle(req);
    }

    const token = this.authService.getAccessToken();

    // If no token, do NOT attempt refresh
    if (!token) {
      return next.handle(req);
    }

    const authReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`,
      },
    });

    return next.handle(authReq).pipe(
      catchError((error) => {
        // If token expired, try to refresh it
        if (error.status === 401 && !req.url.includes('/auth/refresh-token')) {
          // Call refresh-token API
          return this.authService.refreshToken().pipe(
            switchMap((res) => {
              // Save new tokens
              this.authService.saveTokens(res.accessToken, res.refreshToken);

              // Retry original request with new token
              const retryReq = req.clone({
                setHeaders: {
                  Authorization: `Bearer ${res.accessToken}`,
                },
              });

              return next.handle(retryReq);
            })
          );
        }

        // Any other error → pass it forward
        return throwError(() => error);
      })
    );
  }
}
