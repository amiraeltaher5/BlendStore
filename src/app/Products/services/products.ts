import { Injectable } from '@angular/core';
import { IProduct } from '../Models/iproduct';

@Injectable({
  providedIn: 'root',
  // Question 1: providedIn: 'root' means the service is available throughout the entire app
  // as a singleton - only one instance is created and shared across all components
})
export class ProductsService {

  private products: IProduct[] = [
    { id: 1, name: 'Espresso', quantity: 10, price: 50, img: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400', categoryId: 1 },
    { id: 2, name: 'Cappuccino', quantity: 8, price: 65, img: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400', categoryId: 1 },
    { id: 3, name: 'Green Tea', quantity: 0, price: 40, img: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400', categoryId: 2 },
    { id: 4, name: 'Mango Juice', quantity: 2, price: 55, img: 'https://images.unsplash.com/photo-1546173159-315724a31696?w=400', categoryId: 3 },
    { id: 5, name: 'Berry Smoothie', quantity: 1, price: 70, img: 'https://images.unsplash.com/photo-1502741224143-90386d7f8c82?w=400', categoryId: 4 },
    { id: 6, name: 'Chamomile Tea', quantity: 5, price: 35, img: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400', categoryId: 2 },
    { id: 7, name: 'Cold Brew', quantity: 6, price: 75, img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400', categoryId: 1 },
    { id: 8, name: 'Watermelon Juice', quantity: 0, price: 45, img: 'https://images.unsplash.com/photo-1568909344668-6f14a07b56a0?w=400', categoryId: 3 },
    { id: 9, name: 'Avocado Smoothie', quantity: 3, price: 80, img: 'https://images.unsplash.com/photo-1638176066666-ffb2f013c7dd?w=400', categoryId: 4 },
  ];

  // بترجع كل المنتجات
  getAllProducts(): IProduct[] {
    return [...this.products];
  }

  // بترجع منتج بال id
  getProductById(id: number): IProduct | null {
    return this.products.find(p => p.id === id) || null;
  }

  // Buy logic - بتنقص الكمية
  buyProduct(product: IProduct): void {
    const found = this.products.find(p => p.id === product.id);
    if (found) {
      found.quantity--;
    }
  }

  // Filter logic
  getFilteredProducts(searchTerm: string, categoryId: number): IProduct[] {
    return this.products.filter(p => {
      const matchName = p.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchCategory = +categoryId === 0 || p.categoryId === +categoryId;
      return matchName && matchCategory;
    });
  }
}