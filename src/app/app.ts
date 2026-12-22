import { Component } from '@angular/core';
import { Catalogo } from './catalogo/catalogo';
import { ComoPedir } from './como-pedir/como-pedir';
import { Encabezado } from './encabezado/encabezado';
import { Personalizador } from './personalizador/personalizador';
import { Pie } from './pie/pie';
import { Portada } from './portada/portada';

@Component({
  selector: 'app-root',
  imports: [Encabezado, Portada, Catalogo, Personalizador, ComoPedir, Pie],
  templateUrl: './app.html',
})
export class App {}
