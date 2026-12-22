import { Pipe, PipeTransform } from '@angular/core';

/** 12000 → "12.000 Gs" */
@Pipe({ name: 'guaranies' })
export class GuaraniesPipe implements PipeTransform {
  transform(monto: number): string {
    return `${String(Math.round(monto)).replace(/\B(?=(\d{3})+$)/g, '.')} Gs`;
  }
}
