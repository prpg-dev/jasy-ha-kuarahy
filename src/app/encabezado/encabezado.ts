import { Component, inject } from '@angular/core';
import { Tema } from '../core/tema';

@Component({
  selector: 'app-encabezado',
  templateUrl: './encabezado.html',
  styleUrl: './encabezado.css',
})
export class Encabezado {
  protected readonly tema = inject(Tema);
}
