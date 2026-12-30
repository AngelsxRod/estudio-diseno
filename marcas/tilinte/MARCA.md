# Tilinte

**Estado:** aprobada el 30 de diciembre de 2026
**Origen:** creada desde cero para este proyecto
**Permiso de uso:** marca propia y pública

## Idea

Estudio gratuito y abierto para que diseñadores que no programan creen con IA flyers, afiches, logos, rebranding y video. La persona dirige y opina; la IA propone, dibuja y revisa. Nada debe parecer plantilla.

*Tilinte* se dice en Centroamérica de lo que está tenso, como una cuerda estirada. Los buenos encargos también se tensan: alguien jala y el resultado responde.

## Logo

Las dos «t» comparten una sola barra: es una cuerda. La «l» la empuja y las «i» quedan debajo, sin tocarla.

| Archivo | Uso |
| --- | --- |
| `tilinte.svg` | Principal, sobre fondos claros |
| `tilinte-claro.svg` | Sobre `tinta` y otros fondos oscuros |
| `tilinte-una-tinta.svg` | Sellos, fotocopia, grabado y fondos de color |
| `tilinte-simbolo.svg`, `tilinte-simbolo-claro.svg` | Espacios cuadrados y menos de 24 px de alto |
| `tilinte-perfil.png` | Foto de perfil, ya con fondo |

Cada SVG tiene su PNG con fondo transparente.

- **Espacio libre:** el ancho de la «n» por cada lado. Solo la cuerda puede cruzarlo.
- **Tamaño mínimo:** 24 px u 8 mm de alto. Más pequeño, el símbolo.
- **Símbolo:** la cuerda llega a los dos bordes del cuadro. No le agregues margen a los lados.
- **No:** cuerda curva, floja o con grosor variable; cuerda de otro color; puntos de las «i» bajo la cuerda; sombras ni contornos.

## Color

| Token | Valor | Uso |
| --- | --- | --- |
| `tinta` | `#121212` | Letras y fondo oscuro |
| `papel` | `#f1f2f0` | Fondo claro y letras sobre `tinta` |
| `cuerda` | `#ff3d14` | Solo la cuerda. Nunca fondos, botones ni texto |

Contraste: `tinta` con `papel` sirve para todo el texto. `cuerda` da 5,29 sobre `tinta` y 3,15 sobre `papel`: suficiente para una línea gruesa, no para texto pequeño.

## Tipografía

Hanken Grotesk 700 para títulos y 400 para leer, de Google Fonts, licencia OFL en `fonts/`. Las letras del logo son un dibujo propio: no se escriben con esta fuente.

## Imagen

La cuerda es la única ilustración. Si la pieza lleva fotos o trabajos, van rectos, sin marco y debajo de la cuerda.

## Composición

**Constantes:** una sola cuerda por pieza, recta entre apoyos, que entra por un borde y sale por el otro; siempre hay algo que la empuja. **Variables:** la altura del empuje, el lugar y el fondo, claro u oscuro.

`cuerda.js` dibuja el logo para cualquier formato: `cuerda({ sube, desde, hasta })`. Con `sube: 270` es el logo; hasta unos 800, es portada o afiche.

El texto ocupa el vacío que deja la cuerda, alineado a la izquierda y sin tocarla. No va centrado.

## Voz

De tú, breve y directa, como un colega de taller. Verbos físicos: jalar, tensar, soltar, aguantar. Ejemplo: «Tú jalas la cuerda». Evita «mágico», «inteligente», «revolucionario» y prometer resultados en segundos.

## Límites

Sin chispas, varitas, cerebros, robots, lápices, pinceles, plumas de vector, focos ni degradados. Que la cuerda no parezca una gráfica: nunca lleva ejes, puntos marcados, flechas ni cifras.

## Pendiente

- Comparar el logo con otros mediante búsqueda inversa de imágenes.
- El nombre no aparecía en uso en npm ni como cuenta de GitHub el 30 de diciembre de 2026. Eso no equivale a una búsqueda de marca registrada.
