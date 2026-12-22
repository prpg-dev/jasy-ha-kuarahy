/** Geometría del cielo. Es determinista: el prerender y el navegador dibujan lo mismo. */
export interface Rayo {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  grosor: number;
}

export interface Estrella {
  x: number;
  y: number;
  r: number;
}

const redondear = (valor: number) => Math.round(valor * 10) / 10;

export function crearRayos(cantidad = 48): Rayo[] {
  return Array.from({ length: cantidad }, (_, i) => {
    const angulo = (i / cantidad) * Math.PI * 2 - Math.PI / 2;
    const largo = i % 4 === 0 ? 262 : i % 2 === 0 ? 222 : 190;
    return {
      x1: redondear(Math.cos(angulo) * 150),
      y1: redondear(Math.sin(angulo) * 150),
      x2: redondear(Math.cos(angulo) * largo),
      y2: redondear(Math.sin(angulo) * largo),
      grosor: i % 4 === 0 ? 4 : 2.5,
    };
  });
}

export function crearEstrellas(cantidad = 60): Estrella[] {
  const azar = (semilla: number) => {
    const valor = Math.sin(semilla * 127.1) * 43758.5453;
    return valor - Math.floor(valor);
  };
  return Array.from({ length: cantidad }, (_, i) => ({
    x: redondear(azar(i + 1) * 1400),
    y: redondear(azar(i + 101) * 540 + 10),
    r: redondear(1.2 + (i % 4) * 0.7),
  })).filter((estrella) => Math.hypot(estrella.x - 700, estrella.y - 280) > 160);
}
