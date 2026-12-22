import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  it('muestra la marca y todas las secciones', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const raiz: HTMLElement = fixture.nativeElement;
    expect(raiz.querySelector('h1')?.textContent).toBe('Jasy ha Kuarahy');
    for (const id of ['catalogo', 'esferas', 'pedir']) {
      expect(raiz.querySelector(`#${id}`)).not.toBeNull();
    }
  });
});
