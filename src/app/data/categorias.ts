import datos from './catalogo.json';

export interface Foto {
  /** Nombre del archivo dentro de public/img */
  archivo: string;
  alt: string;
  ancho: number;
  alto: number;
  /** Qué parte se ve al recortar, por ejemplo "50% 100%" */
  posicion?: string;
}

export interface Precio {
  detalle: string;
  monto: number;
}

export interface Accion {
  texto: string;
  /** Mensaje que se abre escrito en WhatsApp */
  mensaje?: string;
  /** Id de la sección de la página a la que lleva, en lugar de WhatsApp */
  ancla?: string;
}

export interface Categoria {
  id: string;
  nombre: string;
  descripcion: string;
  /** Ocupa todo el ancho */
  destacada?: boolean;
  fotos: Foto[];
  precios?: Precio[];
  accion: Accion;
}

export const CATEGORIAS: readonly Categoria[] = datos;
