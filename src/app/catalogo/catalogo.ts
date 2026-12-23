import { Component } from '@angular/core';
import { GuaraniesPipe } from '../core/guaranies-pipe';
import { IrA } from '../core/ir-a';
import { enlaceWhatsapp } from '../core/whatsapp';
import { CATEGORIAS } from '../data/categorias';

@Component({
  selector: 'app-catalogo',
  imports: [GuaraniesPipe, IrA],
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.css',
})
export class Catalogo {
  protected readonly categorias = CATEGORIAS.map((categoria) => ({
    ...categoria,
    enlace: enlaceWhatsapp(categoria.accion.mensaje ?? ''),
  }));
}
