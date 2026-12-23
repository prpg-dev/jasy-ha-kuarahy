import { DOCUMENT, Injectable, afterNextRender, computed, inject, signal } from '@angular/core';

export type NombreTema = 'kuarahy' | 'jasy';

/**
 * Tema de la página: Kuarahy (sol, claro) o Jasy (luna, oscuro).
 *
 * El script de index.html elige el tema inicial antes de pintar y lo deja en `data-tema`.
 * Los colores dependen solo de ese atributo, así que el HTML prerenderizado sirve para los dos.
 */
@Injectable({ providedIn: 'root' })
export class Tema {
  private readonly raiz = inject(DOCUMENT).documentElement;
  private readonly actual = signal<NombreTema>('kuarahy');

  readonly nombre = this.actual.asReadonly();
  readonly textoBoton = computed(() =>
    this.actual() === 'jasy' ? 'Cambiar a Kuarahy, modo claro' : 'Cambiar a Jasy, modo oscuro',
  );

  constructor() {
    afterNextRender(() =>
      this.actual.set(this.raiz.dataset['tema'] === 'jasy' ? 'jasy' : 'kuarahy'),
    );
  }

  alternar(): void {
    const nuevo: NombreTema = this.actual() === 'jasy' ? 'kuarahy' : 'jasy';
    this.actual.set(nuevo);
    this.raiz.dataset['tema'] = nuevo;
    try {
      localStorage.setItem('tema', nuevo);
    } catch {
      // Sin almacenamiento (modo privado, por ejemplo), el tema dura lo que dure la visita.
    }
  }
}
