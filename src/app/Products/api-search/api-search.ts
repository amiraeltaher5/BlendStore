import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CurrencyPipe } from '@angular/common';
import { ApiProductsService, IApiProduct } from '../services/api-products.service';

@Component({
  selector: 'app-api-search',
  imports: [FormsModule, CurrencyPipe],
  templateUrl: './api-search.html',
  styleUrl: './api-search.css',
})
export class ApiSearch {
  searchTerm: string = '';
  searchResults: IApiProduct[] = [];
  isLoading: boolean = false;
  hasSearched: boolean = false;

  constructor(private apiProductsService: ApiProductsService) {}


   // لو الـ input فاضي مش بيعمل حاجة، لو فيه كلمة بيكلم الـ API ويعرض النتايج.
  search() {
    if (!this.searchTerm.trim()) return;

    this.isLoading = true;
    this.hasSearched = true;

    this.apiProductsService.searchProducts(this.searchTerm).subscribe({
      next: (data) => {
        this.searchResults = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Search error:', err);
        this.isLoading = false;
      }
    });
  }
}