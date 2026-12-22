# Jasy ha Kuarahy

Landing con catálogo y personalizador de productos para [@jasyhakuarahy\_](https://www.instagram.com/jasyhakuarahy_/), un emprendimiento de accesorios y detalles personalizados de Luque, Paraguay.

**[Ver la página](https://prpg-dev.github.io/jasy-ha-kuarahy/)**

| Kuarahy, modo claro                        | Jasy, modo oscuro                        |
| ------------------------------------------ | ---------------------------------------- |
| ![Portada en modo claro](docs/kuarahy.png) | ![Portada en modo oscuro](docs/jasy.png) |

El nombre significa "luna y sol" en guaraní, y de ahí sale el cambio de tema: al tocar el sol, una sombra lo cubre hasta dejar la luna.

## Qué hace

- **Personalizador de esferas:** se elige el modelo, el moño y el nombre, y la vista previa cambia al instante.
- **Pedidos por WhatsApp:** cada botón abre el chat con el mensaje ya escrito. No hay backend ni se guardan datos.
- **Modo claro y oscuro:** respeta la preferencia del sistema, recuerda la elección y no parpadea al cargar.
- **Catálogo en un JSON:** agregar un producto no requiere tocar componentes.

![Personalizador de esferas](docs/personalizador.png)

## Decisiones

**¿Por qué Angular, si alcanzaba con HTML?** Para una página así, HTML, CSS y un poco de JavaScript son suficientes. Elegí Angular porque es el stack con el que trabajo y porque el catálogo va a crecer. Para compensar el peso, la página se **prerenderiza** al compilar: el contenido llega en el HTML, sin esperar al JavaScript.

**El tema vive en CSS, no en los componentes.** Un script mínimo en `index.html` define `data-tema` antes de pintar, y los colores y la animación dependen de variables CSS. Así, el mismo HTML prerenderizado sirve para los dos modos.

**Sin router, NgRx ni librería de componentes.** Es una sola página, y los signals alcanzan para el estado del personalizador.

**Las fuentes se sirven desde el propio sitio**, sin pedidos a Google Fonts.

## Desarrollo

Requiere Node 22.22.3+, 24.15+ o 26+.

```bash
npm install
npm start           # http://localhost:4827
npm test            # tests con Vitest
npm run build
```

## Agregar un producto

1. Guardá la foto en `public/img`, de preferencia en WebP.
2. Sumá la categoría en `src/app/data/catalogo.json`:

```json
{
  "id": "llaveros",
  "nombre": "Llaveros",
  "descripcion": "Con nombre o inicial.",
  "fotos": [
    { "archivo": "llaveros.webp", "alt": "Tres llaveros con nombres", "ancho": 800, "alto": 800 }
  ],
  "precios": [{ "detalle": "Con nombre", "monto": 10000 }],
  "accion": { "texto": "Consultar llaveros", "mensaje": "Hola, quiero consultar por los llaveros." }
}
```

`precios` es opcional, y sin fotos (`"fotos": []`) la categoría se muestra como una fila de texto. El teléfono y el Instagram están en `src/app/data/negocio.ts`.

## Deploy

Cada push a `main` corre los tests, compila y publica en GitHub Pages con [este workflow](.github/workflows/deploy.yml). La primera vez hay que elegir **GitHub Actions** en **Settings > Pages > Source**.

## SEO

Título, descripción, canonical, Open Graph y datos estructurados (JSON-LD) están en `src/index.html`; `robots.txt`, `sitemap.xml` y `404.html`, en `public`.

- La URL `https://prpg-dev.github.io/jasy-ha-kuarahy/` está escrita en `index.html`, `robots.txt` y `sitemap.xml`. Si cambia el dominio, hay que actualizarla en los tres, y también el enlace de `404.html`.
- Los buscadores solo leen `robots.txt` en la raíz del dominio. Mientras el sitio esté en una subcarpeta de `github.io`, no lo toman en cuenta: el sitemap se envía a mano desde Google Search Console.

## Derechos

La marca, el logo y las fotos pertenecen a Jasy ha Kuarahy y no se pueden reutilizar.
