import { Routes } from '@angular/router';
import { Home } from './core/home/home';
import { About } from './core/about/about';
import { Contact } from './core/contact/contact';
import { NotFound } from './core/not-found/not-found';
import { Profile } from './profile/profile/profile';
import { Products } from './Products/products/products';
import { ProductDetail } from './Products/product-detail/product-detail';
import { Register } from './auth/components/register/register';
import { Login } from './auth/components/login/login';
import { Clock } from './core/clock/clock';
import { ProductsList } from './Products/products-list/products-list';
import { guestGuard } from './guards/guest-guard';
import { ApiSearch } from './Products/api-search/api-search';
import { ApiProducts } from './Products/api-products/api-products';

export const routes: Routes = [
  // Question 3: first-match wins strategy - Angular matches routes from top to bottom
  // and stops at the first match so order matters

  // Question 2: Yes, order of routes matters because of first-match wins strategy
  // More specific routes should come before less specific ones

  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    component: Home,
  },
  {
    path: 'about',
    component: About,
  },
  {
    path: 'contact',
    component: Contact,
  },
  {
    path: 'profile',
    component: Profile,
  },
  {
    path: 'products',
    component: Products,
  },
  // Task 5 Day 4: Product Details Route
  {
    path: 'products/:id',
    component: ProductDetail,
  },
  {
    path: 'login',
    component: Login,
    // Task 3 Day 6: Guest Guard
    canActivate: [guestGuard],   // ربطنا الـ guard بالـ route عن طريق canActivate.

  },
  {
    path: 'register',
    component: Register,
    // Task 3 Day 6: Guest Guard
    canActivate: [guestGuard],
  },
  // Task 3 Day 5: Clock Route
  {
    path: 'clock',
    component: Clock,
  },
  // Task 4 Day 5: Products List with Search
  {
    path: 'products-list',
    component: ProductsList,
  },
  // Task 5 Day 6: API Search Route
  {
    path: 'search-products',
    component: ApiSearch,
  },
  // Task 1 Day 6: API Products Route
  {
    path: 'api-products',
    component: ApiProducts,
  },
  {
    path: '**',
    component: NotFound,
    //لازم تكون أخر حاجه
  },
];