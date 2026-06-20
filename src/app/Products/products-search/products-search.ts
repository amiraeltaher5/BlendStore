import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CurrencyPipe, TitleCasePipe } from '@angular/common';
import { IProduct } from '../Models/iproduct';

@Component({
  selector: 'app-products-search',
  imports: [CurrencyPipe, TitleCasePipe],
  templateUrl: './products-search.html',
  styleUrl: './products-search.css',
})
export class ProductsSearch implements OnChanges {

  // @Input: بيستقبل الـ searchTerm من الـ Parent
  @Input() searchTerm: string = '';
  @Input() allProducts: IProduct[] = [];

  filteredProducts: IProduct[] = [];

  // Task 4: ngOnChanges - بيتشغل كل ما الـ @Input يتغير زي السيرش أو all Products
  ngOnChanges(changes: SimpleChanges): void {
    console.log('ngOnChanges fired:', changes);

    if (changes['searchTerm'] || changes['allProducts']) {
      this.filteredProducts = this.allProducts.filter(p => 
        p.name.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }
  }
}