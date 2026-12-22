import { Component, computed, signal } from '@angular/core';
import { enlaceWhatsapp } from '../core/whatsapp';
import { MODELOS, MONOS, crearBolitas, llevaMono, mensajeDePedido } from './esfera';

@Component({
  selector: 'app-personalizador',
  templateUrl: './personalizador.html',
  styleUrl: './personalizador.css',
})
export class Personalizador {
  protected readonly modelos = MODELOS;
  protected readonly monos = MONOS;
  protected readonly bolitas = crearBolitas();

  protected readonly nombre = signal('Juliette');
  protected readonly modelo = signal(MODELOS[2]);
  protected readonly mono = signal(MONOS[0]);

  protected readonly conMono = computed(() => llevaMono(this.modelo()));
  protected readonly conFoto = computed(() => this.modelo().id === 'foto');
  protected readonly nombreVisible = computed(() => this.nombre().trim() || 'Tu nombre');
  protected readonly colorNombre = computed(() =>
    this.conMono() && this.mono().id === 'dorado' ? '#e0ac5c' : '#fff',
  );
  /** Achica la letra para que los nombres largos entren en la esfera. */
  protected readonly tamano = computed(() =>
    Math.min(96, Math.round(560 / Math.max(this.nombreVisible().length, 5))),
  );
  protected readonly descripcion = computed(() => {
    const partes = [`Vista previa: esfera ${this.modelo().nombre.toLowerCase()}`];
    if (this.conMono()) partes.push(`moño ${this.mono().nombre.toLowerCase()}`);
    if (!this.conFoto()) partes.push(`con el nombre ${this.nombreVisible()}`);
    return partes.join(', ');
  });
  protected readonly enlace = computed(() =>
    enlaceWhatsapp(
      mensajeDePedido({ modelo: this.modelo(), mono: this.mono(), nombre: this.nombre() }),
    ),
  );
}
