import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'mock'
})
export class MockPipe implements PipeTransform {

  transform(value: string): string {
    if (!value) return '';
    return value
      .split('')
      .map((c, i) => (Math.random() > 0.5 ? c.toUpperCase() : c.toLowerCase()))
      .join('');
  }
}
