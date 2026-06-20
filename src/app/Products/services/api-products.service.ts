import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_URLS } from '../../constants/API_URLS';

export interface IApiProduct {
  id: number;
  title: string;
  price: number;
  images: string[];
  category: {
    id: number;
    name: string;
    image: string;
  };
}

@Injectable({
  providedIn: 'root',
})
export class ApiProductsService {
  private http = inject(HttpClient);

  // دي الـ method اللي بتكلم الـ API وبترجع Observable من المنتجات.

  getAllProducts(): Observable<IApiProduct[]> {
    return this.http.get<IApiProduct[]>(API_URLS.getAllProducts);
  }

  searchProducts(title: string): Observable<IApiProduct[]> {
    return this.http.get<IApiProduct[]>(API_URLS.searchProducts(title));
  }
}