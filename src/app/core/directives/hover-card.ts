import { Directive, ElementRef, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[appHoverCard]',
})
export class HoverCard {
  // @Input
  @Input() hoverScale: number = 1.05;

  // @Input
  @Input() hoverShadow: string = '0 8px 25px rgba(0,0,0,0.2)';

  constructor(private el: ElementRef) {}

  @HostListener('mouseenter') onMouseEnter() {
    this.el.nativeElement.style.transform = `scale(${this.hoverScale})`;
    this.el.nativeElement.style.boxShadow = this.hoverShadow;
    this.el.nativeElement.style.transition = 'all 0.3s ease';
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.el.nativeElement.style.transform = 'scale(1)';
    this.el.nativeElement.style.boxShadow = 'none';
  }
}