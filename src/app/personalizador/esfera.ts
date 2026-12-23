export interface Modelo {
  id: 'roja' | 'dorada' | 'acrilico' | 'foto';
  nombre: string;
  relleno: string;
}

export interface Mono {
  id: 'rojo' | 'verde' | 'dorado' | 'blanco';
  nombre: string;
  color: string;
}

export interface Pedido {
  modelo: Modelo;
  mono: Mono;
  nombre: string;
}

export const MODELOS: readonly Modelo[] = [
  { id: 'roja', nombre: 'Roja', relleno: 'url(#roja)' },
  { id: 'dorada', nombre: 'Dorada', relleno: 'url(#dorada)' },
  { id: 'acrilico', nombre: 'Acrílico con nombre', relleno: 'url(#acrilico)' },
  { id: 'foto', nombre: 'Acrílico con foto', relleno: 'none' },
];

export const MONOS: readonly Mono[] = [
  { id: 'rojo', nombre: 'Rojo', color: '#c8101c' },
  { id: 'verde', nombre: 'Verde', color: '#0b7a3b' },
  { id: 'dorado', nombre: 'Dorado', color: '#c98f45' },
  { id: 'blanco', nombre: 'Blanco', color: '#f4f4f4' },
];

export const llevaMono = (modelo: Modelo) => modelo.id === 'acrilico' || modelo.id === 'foto';

export function mensajeDePedido({ modelo, mono, nombre }: Pedido): string {
  const partes = [`Hola, quiero una esfera navideña. Modelo: ${modelo.nombre.toLowerCase()}.`];
  if (llevaMono(modelo)) {
    partes.push(`Moño: ${mono.nombre.toLowerCase()}.`);
  }
  partes.push(
    modelo.id === 'foto'
      ? 'Les mando la foto por acá.'
      : `Nombre: ${nombre.trim() || 'a definir'}.`,
  );
  return partes.join(' ');
}

/** Bolitas blancas del fondo de la esfera de acrílico. */
export function crearBolitas(): { x: number; y: number; opacidad: number }[] {
  const bolitas = [];
  for (let fila = 0; fila < 8; fila++) {
    for (let columna = -9; columna <= 9; columna++) {
      const x = 200 + columna * 14 + (fila % 2) * 7;
      const y = 424 - fila * 12;
      if (Math.hypot(x - 200, y - 270) < 158) {
        const brillo = (columna * columna + fila * 3) % 5;
        bolitas.push({ x, y, opacidad: Math.round((0.55 + brillo * 0.09) * 100) / 100 });
      }
    }
  }
  return bolitas;
}
