import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
  AbstractControl,
  ValidationErrors,
} from '@angular/forms';
import { Router } from '@angular/router';
import { Navbar } from '../navbar/navbar';

function passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
  const p = control.get('password')?.value;
  const cp = control.get('confirmPassword')?.value;
  if (p && cp && p !== cp) return { passwordMismatch: true };
  return null;
}

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, Navbar],
  templateUrl: './signup.html',
  styleUrls: ['./signup.css'],
})
export class SignupComponent {
  form = new FormBuilder().group(
    {
      fullName: ['', [Validators.required, this.nameOnlyValidator]],
      email: ['', [Validators.required, this.emailRegexValidator]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]],
      terms: [false, [Validators.requiredTrue]],
    },
    { validators: passwordMatchValidator }
  );

  submitting = false;
  success = '';
  error = '';

  constructor(private router: Router, private authService: AuthService) {}

  // convenience getters
  get fullName() {
    return this.form.get('fullName');
  }
  get email() {
    return this.form.get('email');
  }
  get password() {
    return this.form.get('password');
  }
  get confirmPassword() {
    return this.form.get('confirmPassword');
  }
  get terms() {
    return this.form.get('terms');
  }

  nameOnlyValidator(control: AbstractControl): ValidationErrors | null {
    const value = control.value || '';
    const regex = /^[A-Za-z ]+$/; // alphabet + spaces only
    if (value.trim() === '') return { required: true }; // empty check
    if (!regex.test(value)) return { nameInvalid: true };
    return null;
  }

  emailRegexValidator(control: AbstractControl): ValidationErrors | null {
    const value = control.value || '';

    // Simple and reliable email regex
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/;

    if (value.trim() === '') return { required: true };
    if (!emailRegex.test(value)) return { emailInvalid: true };

    return null;
  }

  passwordStrength(): 'Weak' | 'Medium' | 'Strong' {
    const val = this.password?.value || '';
    let score = 0;
    if (val.length >= 6) score++;
    if (/[0-9]/.test(val)) score++;
    if (/[^A-Za-z0-9]/.test(val)) score++;
    if (val.length >= 12) score++;
    if (score <= 1) return 'Weak';
    if (score === 2 || score === 3) return 'Medium';
    return 'Strong';
  }

  submit() {
    this.error = '';
    this.success = '';

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitting = true;

    const payload = {
      fullName: this.fullName?.value,
      email: this.email?.value,
      password: this.password?.value,
    };

    this.authService.signup(payload).subscribe({
      next: () => {
        this.success = 'Registration successful — redirecting to login...';
        setTimeout(() => this.router.navigate(['/login']), 1200);
      },
      error: (err) => {
        this.error = err?.error || 'Signup failed';
        this.submitting = false;
      },
    });
  }
}
