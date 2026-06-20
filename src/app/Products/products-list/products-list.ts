import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductsService } from '../services/products';
import { IProduct } from '../Models/iproduct';
import { ProductsSearch } from '../products-search/products-search';

@Component({
  selector: 'app-products-list',
  imports: [FormsModule, ProductsSearch],
  templateUrl: './products-list.html',
  styleUrl: './products-list.css',
})
export class ProductsList {

  searchTerm: string = '';
  allProducts: IProduct[] = [];

  constructor(private productsService: ProductsService) {
    this.allProducts = this.productsService.getAllProducts();
  }
}