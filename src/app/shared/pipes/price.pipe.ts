import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'price',
  standalone: true,
})
export class PricePipe implements PipeTransform {
  transform(value: number | null | undefined, currency: string = '₹'): string {
    if (value == null || value == undefined) {
      return '-';
    }

    return `${currency} ${value.toLocaleString('en-IN')}`;
  }
}
