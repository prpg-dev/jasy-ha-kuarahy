import { Component, inject } from '@angular/core';
import { Tema } from '../core/tema';
import { enlaceWhatsapp } from '../core/whatsapp';
import { crearEstrellas, crearRayos } from './cielo';

@Component({
  selector: 'app-portada',
  templateUrl: './portada.html',
  styleUrl: './portada.css',
})
export class Portada {
  protected readonly tema = inject(Tema);
  protected readonly rayos = crearRayos();
  protected readonly estrellas = crearEstrellas();
  protected readonly destellos = [
    'translate(250 150) scale(1.5)',
    'translate(306 206) scale(.6)',
    'translate(1130 370) scale(1.7)',
    'translate(1066 432) scale(.7)',
    'translate(1040 120) scale(.8)',
    'translate(370 430) scale(.8)',
  ];
  protected readonly whatsapp = enlaceWhatsapp(
    'Hola, vi la página de Jasy ha Kuarahy y quiero hacer una consulta.',
  );
}
