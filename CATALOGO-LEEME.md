# Catálogo de Editorial Teresina

Desde diciembre de 2026 el catálogo de la web ya no depende de Sanity: está en este mismo repositorio, en el archivo `assets/catalogo.json`. Lo lee la web (catálogo, fichas, cesta) y también el pago con Stripe, que toma de aquí los precios.

## Cómo cambiar un libro

1. En GitHub, abre `assets/catalogo.json` y pulsa el lápiz («Edit this file»).
2. Cambia los datos del libro y pulsa «Commit changes». La web se actualiza sola en un minuto.

Cada libro tiene estos campos:

- `title`: título.
- `slug`: identificador para la dirección de la ficha (minúsculas, sin acentos, con guiones). No lo cambies en libros ya publicados.
- `price`: precio en euros con IVA (por ejemplo `22` o `18.5`). Con `0` el libro no se puede comprar.
- `status`: `preventa`, `disponible`, `en-edicion` o `agotado`. Solo se puede pagar en `preventa` y `disponible`.
- `collection`: `clasicos-griegos`, `clasicos-latinos`, `pensamiento`, `nuevas-voces`, `literatura`, `poesia`, `universal`, `ediciones-juridicas` o `novela-diversion`.
- `binding`, `dimensions`, `pages`, `isbn`, `publicationDate` (`AAAA-MM-DD`), `synopsis`: datos de la ficha. Si no se conocen, `null`.
- `authors`: lista de autores, por ejemplo `["Homero"]`.
- `idioma`: `es` para castellano o `ca` para catalán. Los libros `ca` aparecen en la web en catalán (`/ca/`).
- `cover`: ruta de la portada, por ejemplo `/assets/portadas/la-odisea.jpg`, o `null` mientras no haya portada. Las portadas se suben a la carpeta `assets/portadas`.

Cuidado con las comillas y las comas: si el archivo queda mal escrito, el catálogo no se carga. GitHub marca en rojo los errores antes de guardar.

`assets/catalogo-respaldo.json` es una copia de seguridad del mismo catálogo. `assets/autores.json` guarda las biografías y las fotos (assets/autor-*.jpg/png/avif) de los autores que estaban en Sanity.
