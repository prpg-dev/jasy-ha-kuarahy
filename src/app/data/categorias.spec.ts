import { CATEGORIAS } from './categorias';

// Protege el catálogo de errores comunes al editar el JSON a mano.
describe('catálogo', () => {
  it('no repite ids', () => {
    const ids = CATEGORIAS.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each(CATEGORIAS)('$nombre tiene un destino y fotos con descripción', (categoria) => {
    expect(categoria.accion.mensaje || categoria.accion.ancla).toBeTruthy();
    for (const foto of categoria.fotos) {
      expect(foto.alt.length).toBeGreaterThan(5);
    }
  });
});
