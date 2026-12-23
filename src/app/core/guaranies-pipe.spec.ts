import { GuaraniesPipe } from './guaranies-pipe';

describe('GuaraniesPipe', () => {
  it.each([
    [500, '500 Gs'],
    [5000, '5.000 Gs'],
    [12000, '12.000 Gs'],
    [1250000, '1.250.000 Gs'],
  ])('formatea %i como %s', (monto, texto) => {
    expect(new GuaraniesPipe().transform(monto)).toBe(texto);
  });
});
