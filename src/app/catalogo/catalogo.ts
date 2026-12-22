import { Component } from '@angular/core';
import { GuaraniesPipe } from '../core/guaranies-pipe';
import { enlaceWhatsapp } from '../core/whatsapp';
import { CATEGORIAS } from '../data/categorias';

@Component({
  selector: 'app-catalogo',
  imports: [GuaraniesPipe],
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.css',
})
export class Catalogo {
  protected readonly categorias = CATEGORIAS.map((categoria) => ({
    ...categoria,
    enlace: categoria.accion.ancla ?? enlaceWhatsapp(categoria.accion.mensaje ?? ''),
    externo: !categoria.accion.ancla,
  }));
}
