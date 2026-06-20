import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'creditCard',
})
export class CreditCardPipe implements PipeTransform {
  transform(value: string, hideDigits: boolean = false): string {
    // Task 3 format credit card
    const formatted = value.replace(/(\d{4})(\d{4})(\d{4})(\d{4})/, '$1 - $2 - $3 - $4');

    // Bonus hide all digits except last 4
    if (hideDigits) {
      return formatted.replace(/\d(?=.{4,})/g, '*');
    }
    return formatted;
  }
}