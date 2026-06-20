import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth';

// Task 3: Guest Guard - لو اليوزر logged in مينفعش يدخل على login أو register

//بيشوف هل في token في الـ localStorage — لو في يمنع الدخول ويحوله لـ /products، لو مفيش يخليه يدخل.

export const guestGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isLoggedIn()) {
    // لو logged in بيحوله لـ /products
    router.navigate(['/products']);
    return false;
  } else {
    // لو مش logged in بيخليه يدخل على الصفحة
    return true;
  }
};