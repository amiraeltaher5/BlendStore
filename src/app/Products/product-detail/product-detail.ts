import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { IProduct } from '../Models/iproduct';
import { CurrencyPipe } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductsService } from '../services/products';

@Component({
  selector: 'app-product-detail',
  imports: [CurrencyPipe],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css',
})
export class ProductDetail {
  // @Input: بيستقبل المنتج من الـ Parent (Modal)
  @Input() product!: IProduct;

  // @Output: بيبعت event للـ Parent لما اليوزر يضغط Close
  @Output() closed = new EventEmitter<void>();


  // Task 5: للـ Route - بيجيب المنتج من الـ URL
  // Task 2: inject() function - الطريقة التانية 
  private activatedRoute = inject(ActivatedRoute);
  private productsService = inject(ProductsService);
  private router = inject(Router);

  routeProduct: IProduct | null = null;

  constructor() {
    const id = Number(this.activatedRoute.snapshot.paramMap.get('id'));
    if (id) {
      this.routeProduct = this.productsService.getProductById(id);
    }
  }

  closeDetails() {
    this.closed.emit();
  }

  // Task 5: زرار Back للرجوع لصفحة المنتجات
  back() {
    this.router.navigate(['/products']);
  }
}