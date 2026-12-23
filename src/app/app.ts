import { Component, DOCUMENT, afterNextRender, inject } from '@angular/core';
import { Catalogo } from './catalogo/catalogo';
import { ComoPedir } from './como-pedir/como-pedir';
import { limpiarAncla } from './core/ir-a';
import { Encabezado } from './encabezado/encabezado';
import { Personalizador } from './personalizador/personalizador';
import { Pie } from './pie/pie';
import { Portada } from './portada/portada';
import { VolverArriba } from './volver-arriba/volver-arriba';

@Component({
  selector: 'app-root',
  imports: [Encabezado, Portada, Catalogo, Personalizador, ComoPedir, Pie, VolverArriba],
  templateUrl: './app.html',
})
export class App {
  constructor() {
    const documento = inject(DOCUMENT);
    // Quien entra con un enlace a una sección llega a ella, y después la dirección queda limpia.
    afterNextRender(() => {
      if (documento.readyState === 'complete') {
        limpiarAncla(documento);
      } else {
        documento.defaultView?.addEventListener('load', () => limpiarAncla(documento), {
          once: true,
        });
      }
    });
  }
}
