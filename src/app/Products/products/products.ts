import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CurrencyPipe, TitleCasePipe, NgStyle } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Store } from '../../Models/store';
import { IProduct } from '../Models/iproduct';
import { ICategory } from '../Models/icategory';
import { ProductCard } from '../../core/directives/product-card';
import { HoverCard } from '../../core/directives/hover-card';
import { ProductsService } from '../services/products';

@Component({
  selector: 'app-products',
  imports: [FormsModule, ProductCard, CurrencyPipe, TitleCasePipe, NgStyle, HoverCard, RouterLink],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  store: Store = {
    Name: 'BlendStore',
    Branches: ['Cairo', 'Alexandria', 'Qena'],
    Logo: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=200',
  };

  storeOwner: string = 'Amira Mohammed';
  searchTerm: string = '';
  selectedCategory: number = 0;

  categories: ICategory[] = [
    { id: 1, name: 'Coffee' },
    { id: 2, name: 'Tea' },
    { id: 3, name: 'Juices' },
    { id: 4, name: 'Smoothies' },
  ];

  // Task 2: Way 1 - Constructor Injection
  constructor(private productsService: ProductsService) {}

  // Task 2: Way 2 - inject() function
  // private productsService = inject(ProductsService);

  get filteredProducts(): IProduct[] {
    return this.productsService.getFilteredProducts(this.searchTerm, this.selectedCategory);
  }

// searchTerm: string = '';

// get filteredProducts(): IProduct[] {
//   return this.products.filter(p =>
//     p.name.toLowerCase().includes(this.searchTerm.toLowerCase())
//   );
// }

  buyProduct(product: IProduct): void {
    this.productsService.buyProduct(product);
  }
}