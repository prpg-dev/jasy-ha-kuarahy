import { TestBed } from '@angular/core/testing';
import { Tema } from './tema';

describe('Tema', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.dataset['tema'] = 'kuarahy';
  });

  it('alterna, actualiza el documento y recuerda la elección', () => {
    const tema = TestBed.inject(Tema);
    tema.alternar();
    expect(tema.nombre()).toBe('jasy');
    expect(document.documentElement.dataset['tema']).toBe('jasy');
    expect(localStorage.getItem('tema')).toBe('jasy');

    tema.alternar();
    expect(tema.nombre()).toBe('kuarahy');
  });
});
