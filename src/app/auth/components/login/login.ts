import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  errorMessage: string = '';
  loginForm: FormGroup;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {

   // الـ form فيه fieldين بـ validators — الـ email لازم يكون email صح، والـ password لازم 6 حروف على الأقل.

    this.loginForm = new FormGroup({
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', [Validators.required, Validators.minLength(6)]),
    });
  }

  // Getters
  get email() { return this.loginForm.get('email'); }
  get password() { return this.loginForm.get('password'); }

  // Task 2: Login بيكلم الـ API
  login() {
    this.authService.login(this.loginForm.getRawValue()).subscribe({
      next: () => {
        // لو Login نجح بيحول لصفحة المنتجات
        this.router.navigate(['/products']);
      },

      // لو فشل بيعرض error message
      
      error: (err: any) => {
        this.errorMessage = 'Invalid email or password. Please try again.';
        console.error('Login error:', err);
      }
    });
  }

  // Reset
  reset() {
    this.loginForm.reset();
    this.errorMessage = '';
  }
}