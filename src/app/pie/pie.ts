import { Component } from '@angular/core';
import { enlaceWhatsapp } from '../core/whatsapp';
import { NEGOCIO } from '../data/negocio';

@Component({
  selector: 'app-pie',
  templateUrl: './pie.html',
  styleUrl: './pie.css',
})
export class Pie {
  protected readonly negocio = NEGOCIO;
  protected readonly whatsapp = enlaceWhatsapp(
    'Hola, vi la página de Jasy ha Kuarahy y quiero hacer una consulta.',
  );
}
