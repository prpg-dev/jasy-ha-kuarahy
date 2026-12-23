import { NEGOCIO } from '../data/negocio';

/** Arma el enlace que abre WhatsApp con el mensaje ya escrito. */
export function enlaceWhatsapp(mensaje: string): string {
  return `https://wa.me/${NEGOCIO.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}
