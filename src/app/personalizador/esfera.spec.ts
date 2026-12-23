import { MODELOS, MONOS, mensajeDePedido } from './esfera';

const modelo = (id: string) => MODELOS.find((m) => m.id === id)!;
const mono = (id: string) => MONOS.find((m) => m.id === id)!;

describe('mensajeDePedido', () => {
  it('no menciona el moño en las esferas de color', () => {
    expect(mensajeDePedido({ modelo: modelo('roja'), mono: mono('verde'), nombre: 'Sol' })).toBe(
      'Hola, quiero una esfera navideña. Modelo: roja. Nombre: Sol.',
    );
  });

  it('incluye el moño y el nombre en el acrílico', () => {
    expect(
      mensajeDePedido({ modelo: modelo('acrilico'), mono: mono('verde'), nombre: ' Sol ' }),
    ).toBe(
      'Hola, quiero una esfera navideña. Modelo: acrílico con nombre. Moño: verde. Nombre: Sol.',
    );
  });

  it('avisa que manda la foto y omite el nombre', () => {
    const mensaje = mensajeDePedido({ modelo: modelo('foto'), mono: mono('rojo'), nombre: 'Sol' });
    expect(mensaje).toContain('Les mando la foto por acá.');
    expect(mensaje).not.toContain('Sol');
  });

  it('deja el nombre a definir si está vacío', () => {
    expect(
      mensajeDePedido({ modelo: modelo('dorada'), mono: mono('rojo'), nombre: '  ' }),
    ).toContain('Nombre: a definir.');
  });
});
