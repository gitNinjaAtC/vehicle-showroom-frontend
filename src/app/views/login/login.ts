import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { Navbar } from '../navbar/navbar';
import { VehicleCardComponent } from '../vehicle-card/vehicle-card';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, Navbar],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class LoginComponent {
  emailPattern = '^[a-zA-Z0-9._%+\\-]+@[a-zA-Z0-9.\\-]+\\.[A-Za-z]{2,}$';
  error = '';

  constructor(private authService: AuthService, private router: Router) {}

  login(formValues: any) {
    const { email, password } = formValues;

    this.authService.login({ email, password }).subscribe({
      next: (res) => {
        this.authService.saveTokens(res.accessToken, res.refreshToken);

        const role = this.authService.getUserRole();

        let targetRoute = '/showroom';
        if (role === 'Admin') {
          targetRoute = '/admin';
        }
        // else if (role === 'Sales') {
        //   targetRoute = '/sales';
        // }

        this.router.navigate([targetRoute]).then(
          (success) => console.log(' Navigation successful:', success),
          (error) => console.log(' Navigation failed:', error)
        );
      },
      error: () => {
        this.error = 'Invalid email or password.';
      },
    });
  }
}
