import { Component, inject } from '@angular/core';
import { IrA } from '../core/ir-a';
import { Tema } from '../core/tema';

@Component({
  selector: 'app-encabezado',
  imports: [IrA],
  templateUrl: './encabezado.html',
  styleUrl: './encabezado.css',
})
export class Encabezado {
  protected readonly tema = inject(Tema);
}
