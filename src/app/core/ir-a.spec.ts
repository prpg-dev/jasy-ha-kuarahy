import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { IrA } from './ir-a';

@Component({
  imports: [IrA],
  template: `<a appIrA="destino">Ir</a>
    <section id="destino"></section>`,
})
class Prueba {}

describe('IrA', () => {
  it('lleva a la sección y no deja el ancla en la dirección', async () => {
    const desplazar = vi.fn();
    Element.prototype.scrollIntoView = desplazar;
    history.replaceState(null, '', '/#otra-seccion');

    const fixture = TestBed.createComponent(Prueba);
    document.body.append(fixture.nativeElement);
    await fixture.whenStable();
    const enlace: HTMLAnchorElement = fixture.nativeElement.querySelector('a');
    expect(enlace.getAttribute('href')).toBe('#destino');

    enlace.click();
    expect(desplazar).toHaveBeenCalledOnce();
    expect(document.activeElement?.id).toBe('destino');
    expect(location.hash).toBe('');
  });
});
