---
name: nueva-pieza
description: Diseña y exporta una pieza gráfica de una marca del estudio, como posts, carruseles, historias, portadas, tarjetas, volantes, afiches, presentaciones o video. Úsala siempre que el usuario pida un diseño, una variación o un cambio en una pieza existente.
---

# Nueva pieza

## 1. Encargo

Lee `marcas/<marca>/MARCA.md` y mira sus logos, imágenes y dos o tres piezas recientes. Si la marca no está completa, usa antes `nueva-marca`.

Ten claro: qué debe entender o hacer quien la vea, dónde la verá, el formato y el texto exacto. Deduce lo razonable y dilo; pregunta solo por datos que no puedas inventar (fechas, precios, contacto).

## 2. Idea

Escribe en una frase la idea visual que solo sirve para este mensaje y esta marca. Si serviría igual para otro negocio cambiando el logo, busca otra. Decide:

- Un único punto de entrada: qué se ve primero, segundo y tercero.
- Qué ocupa el espacio: tipografía, foto, ilustración o forma. Que una mande.
- Cómo aparece el gesto propio de la marca.

No uses plantillas ni repitas la composición de la pieza anterior. Evita lo genérico: degradados morados, tarjetas redondeadas con icono, brillos, emojis de adorno, todo centrado. En carruseles, varía la composición dentro de un mismo sistema y haz que la primera lámina funcione sola.

## 3. Componer

`npm run pieza -- <marca> <pieza> <formato> [cantidad]`. Trabaja sobre el `design.html` creado; cada `.canvas` es una imagen.

- **Tamaños de texto en 1080 px de ancho:** nada por debajo de 28 px; cuerpo entre 34 y 44.
- **Zonas seguras:** en `story`, 250 px arriba y 340 abajo sin texto. En `vertical`, lo importante dentro del cuadrado central, que es lo que muestra la cuadrícula. En `portada-linkedin`, el tercio izquierdo libre. En `portada-youtube`, lo importante en los 1546×423 px centrales.
- **Impresión:** el lienzo incluye 3 mm de sangrado por lado (`carta` no). Fondos hasta el borde; textos y logos a 8 mm o más del borde del lienzo. Texto desde 7 pt. Medidas en `mm` y `pt`.
- **Tipografía:** cuida los cortes de línea de los títulos, comillas «», rayas y tildes.
- **Elementos fuera del lienzo a propósito:** márcalos con `data-decorativo` para que no salga el aviso.
- **Video:** define `const DURATION` y `function render(t)`, que dibuja el segundo `t` sin depender del cuadro anterior. Con audio, voz o varias escenas, usa la skill `hyperframes`.

## 4. Revisar

1. `npm run exportar -- <design.html>`. Corrige todos los errores y avisos.
2. Abre cada PNG de `salida/` y míralo de verdad. ¿Se entiende en dos segundos y a tamaño de celular? ¿Hay algo cortado, encimado, desalineado o con poco contraste? ¿Sobra algo?
3. Pasa `impeccable` en modo crítica a las piezas importantes.
4. Si tu modelo no puede ver imágenes, dilo: haz las comprobaciones que sí puedas, pide al usuario que mire los archivos y no des la revisión por hecha.
5. Corrige y vuelve a exportar hasta que no encuentres nada que cambiar.

En video, revisa además cuadros sueltos del MP4: inicio, transiciones y final.

## 5. Entregar

Da las rutas de los archivos, la idea en una frase y lo que hayas supuesto. Si es para redes, incluye `texto.md` con el texto de la publicación en la voz de la marca y una descripción de la imagen. Para impresión, avisa que el PDF sale en RGB y sin marcas de corte: la imprenta debe convertirlo a CMYK y dar una prueba de color.
