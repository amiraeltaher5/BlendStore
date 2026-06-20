import { Component, OnInit } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ApiProductsService, IApiProduct } from '../services/api-products.service';

@Component({
  selector: 'app-api-products',
  imports: [CurrencyPipe],
  templateUrl: './api-products.html',
  styleUrl: './api-products.css',
})
export class ApiProducts implements OnInit {
  apiProducts: IApiProduct[] = [];
  isLoading: boolean = true;

  constructor(private apiProductsService: ApiProductsService) {}

  //لما الصفحة تفتح (ngOnInit) بيكلم الـ service، لما البيانات ترجع بيحطها في apiProducts وبيخفي الـ loading spinner.


  ngOnInit(): void {
    this.apiProductsService.getAllProducts().subscribe({
      next: (data) => {
        this.apiProducts = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading products:', err);
        this.isLoading = false;
      }
    });
  }
}