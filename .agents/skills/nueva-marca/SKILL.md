---
name: nueva-marca
description: Registra una marca en el estudio a partir de una página web, un logo, un manual en PDF, capturas de redes o desde cero. Úsala cuando el usuario pase una URL o material de una marca, pida crear una identidad, o quiera una pieza de una marca que no tiene MARCA.md completo.
---

# Nueva marca

Resultado: `marcas/<marca>/` con `MARCA.md`, `marca.css`, logos y fuentes suficientes para diseñar sin volver a preguntar.

## 1. Reunir

`npm run marca -- "<nombre>"` y, según lo que haya:

- **Página web:** `npm run capturar -- <marca> <url>`. Mira los pantallazos antes que los datos: `tokens.json` lista también colores y fuentes que no se ven o que no son de la marca. Confirma en los pantallazos cuáles usa de verdad y en qué proporción.
- **Logo o fotos:** guárdalos en `logos/` o `imagenes/`; `npm run paleta -- <imagen>` da los colores.
- **Manual en PDF:** guárdalo en `referencia/` y léelo. Lo que diga manda sobre la web.
- **Redes o piezas impresas:** pide capturas o fotos y guárdalas en `referencia/`. Busca lo que se repite.
- **Desde cero:** entrevista corta (qué hace, para quién, tres adjetivos, marcas que admira y que rechaza, dónde se usará). Propón dos o tres direcciones realmente distintas, cada una como pieza `lamina-marca-<opcion>`, y deja que elija.

Si dos fuentes se contradicen, dilo y pregunta cuál vale. Pregunta en un solo mensaje solo lo que no se pueda deducir y cambie el diseño. Si la marca no es del usuario, recuérdale pedir permiso.

## 2. Definir

- **Logo:** archivo original, en SVG si existe. Versiones para fondo claro y oscuro solo si la marca las tiene o el usuario las aprueba. Si solo hay un PNG pequeño, pide uno mejor.
- **Color:** tokens con nombre por función en `:root` de `marca.css`. Comprueba los pares con `npm run contraste -- <marca>` y anota los que funcionan.
- **Tipografía:** si está en Google Fonts, `npm run fuente`. Si es de pago, pide el archivo con licencia o propone la alternativa más cercana y anótalo.
- **`marca.css`:** variables, estilo base de `.canvas` (fondo, color, fuente) y títulos. Nada de composiciones: cada pieza se compone aparte.
- **`MARCA.md`:** completa todas las secciones con reglas concretas y observadas. «Moderna y limpia» no sirve; «títulos alineados a la izquierda, a dos tercios del ancho, sobre foto a sangre» sí. Marca como supuesto lo que no esté confirmado.

## 3. Aprobar

Crea la pieza `lamina-marca` (formato `horizontal`) con logo, colores, tipografía y un ejemplo aplicado. Expórtala, mírala y muéstrala. Cuando el usuario la apruebe, cambia el estado a «aprobada» con la fecha.
