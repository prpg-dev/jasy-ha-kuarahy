import { TestBed } from '@angular/core/testing';
import { VolverArriba } from './volver-arriba';

describe('VolverArriba', () => {
  it('aparece al bajar y suelta estrellas al tocarlo', async () => {
    const fixture = TestBed.createComponent(VolverArriba);
    const raiz: HTMLElement = fixture.nativeElement;
    const boton = raiz.querySelector('button')!;
    await fixture.whenStable();
    expect(boton.classList).not.toContain('visible');

    vi.spyOn(window, 'scrollY', 'get').mockReturnValue(900);
    window.dispatchEvent(new Event('scroll'));
    await fixture.whenStable();
    expect(boton.classList).toContain('visible');

    boton.click();
    await fixture.whenStable();
    const estrellas = raiz.querySelectorAll('.cielo svg');
    expect(estrellas.length).toBeGreaterThan(0);

    estrellas.forEach((e) => e.dispatchEvent(new Event('animationend')));
    await fixture.whenStable();
    expect(raiz.querySelectorAll('.cielo svg').length).toBe(0);
  });
});
