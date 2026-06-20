import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appProductCard]',
})
export class ProductCard {
  constructor(private el: ElementRef) {
    this.el.nativeElement.style.cssText += `
      border: 1.5px solid rgba(200, 134, 10, 0.4) !important;
      box-shadow: 0 4px 15px rgba(200, 134, 10, 0.2) !important;
      border-radius: 15px !important;
      transition: all 0.3s ease !important;
    `;
  }

  @HostListener('mouseenter') onMouseEnter() {
    this.el.nativeElement.style.boxShadow = '0 12px 30px rgba(200, 134, 10, 0.8)';
    this.el.nativeElement.style.border = '3px solid #c8860a';
    this.el.nativeElement.style.transform = 'translateY(-8px)';
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.el.nativeElement.style.boxShadow = '0 4px 15px rgba(200, 134, 10, 0.2)';
    this.el.nativeElement.style.border = '1.5px solid rgba(200, 134, 10, 0.4)';
    this.el.nativeElement.style.transform = 'translateY(0)';
  }
}