import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { API_URLS } from '../constants/API_URLS';

export interface ILoginRequest {
  email: string;
  password: string;
}

export interface ILoginResponse {
  access_token: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);

  private tokenKey: string = 'Token';

  //  صفحة Login بـ Reactive Forms بتكلم الـ API وتحفظ الـ token
  //بتبعت الـ email والـ password للـ API، لما يرجع الـ token بتحفظه في الـ localStorage تلقائياً عن طريق tap


  login(loginData: ILoginRequest): Observable<ILoginResponse> {
    return this.http.post<ILoginResponse>(API_URLS.login, loginData).pipe(
      tap((response) => {
        this.saveToken(response.access_token);
      })
    );
  }

  saveToken(token: string) {
    localStorage.setItem(this.tokenKey, token);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  deleteToken() {
    localStorage.removeItem(this.tokenKey);
  }

  logout() {
    this.deleteToken();
    this.router.navigate(['/login']);
  }

  //بتشوف هل في token محفوظ في الـ localStorage ولا لأ — لو في يبقى logged in

  isLoggedIn(): boolean {
    return !!this.getToken();
  }
}