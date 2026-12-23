import { Component, DOCUMENT, afterNextRender, inject, signal } from '@angular/core';
import { irA } from '../core/ir-a';

interface Destello {
  id: number;
  estilo: Record<string, string>;
}

const CANTIDAD = 18;
/** Distancia desde arriba, en píxeles, a partir de la cual aparece el botón. */
const APARECE_EN = 600;

@Component({
  selector: 'app-volver-arriba',
  templateUrl: './volver-arriba.html',
  styleUrl: './volver-arriba.css',
  host: { '(window:scroll)': 'actualizar()' },
})
export class VolverArriba {
  private readonly documento = inject(DOCUMENT);
  private siguienteId = 0;

  protected readonly visible = signal(false);
  protected readonly destellos = signal<Destello[]>([]);

  constructor() {
    // El navegador puede restaurar la posición al recargar, antes del primer scroll.
    afterNextRender(() => this.actualizar());
  }

  protected actualizar(): void {
    this.visible.set((this.documento.defaultView?.scrollY ?? 0) > APARECE_EN);
  }

  protected subir(): void {
    this.lanzarDestellos();
    irA(this.documento, 'inicio');
  }

  protected quitar(id: number): void {
    this.destellos.update((lista) => lista.filter((d) => d.id !== id));
  }

  private lanzarDestellos(): void {
    const ventana = this.documento.defaultView;
    if (ventana?.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const entre = (min: number, max: number) => min + Math.random() * (max - min);
    const nuevos = Array.from({ length: CANTIDAD }, () => ({
      id: this.siguienteId++,
      estilo: {
        '--tamano': `${entre(18, 58)}px`,
        '--x': `${entre(-230, 24)}px`,
        '--y': `${entre(-75, -20)}vh`,
        '--giro': `${entre(-90, 90)}deg`,
        '--duracion': `${entre(0.9, 1.7)}s`,
        '--espera': `${entre(0, 0.35)}s`,
      },
    }));
    this.destellos.update((lista) => [...lista, ...nuevos]);
  }
}
