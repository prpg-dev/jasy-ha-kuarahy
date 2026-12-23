import { DOCUMENT, Directive, inject, input } from '@angular/core';

/** Quita el #ancla de la dirección sin mover la página ni sumar una entrada al historial. */
export function limpiarAncla(documento: Document): void {
  const ventana = documento.defaultView;
  if (ventana?.location.hash) {
    const { pathname, search } = ventana.location;
    ventana.history.replaceState(ventana.history.state, '', pathname + search);
  }
}

/** Lleva a una sección y le pasa el foco, para que el teclado siga desde ahí. */
export function irA(documento: Document, id: string): void {
  const destino = documento.getElementById(id);
  if (!destino) return;
  destino.tabIndex = -1;
  destino.focus({ preventScroll: true });
  destino.scrollIntoView();
  limpiarAncla(documento);
}

/**
 * Enlace a una sección de la página que no deja el #ancla en la dirección.
 * Conserva el href, así se puede copiar o abrir en otra pestaña.
 */
@Directive({
  selector: 'a[appIrA]',
  host: { '[attr.href]': '"#" + appIrA()', '(click)': 'alHacerClic($event)' },
})
export class IrA {
  readonly appIrA = input.required<string>();
  private readonly documento = inject(DOCUMENT);

  protected alHacerClic(evento: MouseEvent): void {
    if (evento.ctrlKey || evento.metaKey || evento.shiftKey || evento.altKey) return;
    evento.preventDefault();
    irA(this.documento, this.appIrA());
  }
}
