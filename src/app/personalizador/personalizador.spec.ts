import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Personalizador } from './personalizador';

describe('Personalizador', () => {
  let fixture: ComponentFixture<Personalizador>;
  let raiz: HTMLElement;

  const elegir = async (texto: string) => {
    const boton = [...raiz.querySelectorAll('button')].find((b) => b.textContent?.trim() === texto);
    boton!.click();
    await fixture.whenStable();
  };
  const mensaje = () => {
    const enlace = raiz.querySelector<HTMLAnchorElement>('a.boton')!;
    return new URL(enlace.href).searchParams.get('text');
  };

  beforeEach(async () => {
    fixture = TestBed.createComponent(Personalizador);
    raiz = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('actualiza la esfera y el pedido al escribir', async () => {
    const campo = raiz.querySelector('input')!;
    campo.value = 'Porfirio';
    campo.dispatchEvent(new Event('input'));
    await fixture.whenStable();

    expect(raiz.querySelector('svg text')?.textContent?.trim()).toBe('Porfirio');
    expect(mensaje()).toContain('Nombre: Porfirio.');
  });

  it('muestra los moños solo en las esferas de acrílico', async () => {
    expect(raiz.textContent).toContain('Moño');
    await elegir('Dorada');
    expect(raiz.textContent).not.toContain('Moño');
  });

  it('con foto oculta el campo del nombre', async () => {
    await elegir('Acrílico con foto');
    await elegir('Blanco');
    expect(raiz.querySelector('input')).toBeNull();
    expect(mensaje()).toContain('Moño: blanco.');
  });
});
