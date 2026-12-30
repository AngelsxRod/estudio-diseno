# Técnicas

`base/tecnicas.js` dibuja en canvas con resolución de sobra para imprimir. Enlázalo antes de tu script:

```html
<canvas id="trama" data-decorativo style="position:absolute;inset:0;width:100%;height:100%"></canvas>
<script src="../../../../base/tecnicas.js"></script>
<script>
document.fonts.load('800 400px "Mi Fuente"').then(() => {
  const l = Tecnicas.lienzo(document.getElementById("trama"));
  l.ctx.fillStyle = "#1d2b24";
  const d = Tecnicas.densidad(l.w, l.h, (ctx, w, h) => {
    ctx.font = '800 400px "Mi Fuente"';
    ctx.textAlign = "center";
    ctx.fillText("Ñ", w / 2, h * 0.75);
  }, { desenfoque: 12 });
  Tecnicas.semitono(l, d, { paso: 14, angulo: 30 });
});
</script>
```

| Función | Qué hace | Cuándo tiene sentido |
| --- | --- | --- |
| `semitono(l, d, {paso, angulo, dibujarPunto})` | Trama de puntos; con `dibujarPunto(ctx, x, y, r)`, de cualquier forma | Impreso, prensa, memoria; un punto que sea el objeto del tema |
| `lineas(l, d, {paso, angulo, onda})` | Líneas que engordan donde hay tinta | Sonido, vibración, billete, viento |
| `contornos(l, d, {niveles})` | Curvas de nivel; pide `desenfoque` de 15 o más | Territorio, eco, calor, crecimiento |
| `repartir(l, d, fn, {mayor, menor, cantidad})` | Llena una forma con objetos sin encimarlos | Abundancia, comunidad, semillas, mercado |
| `deformar(svg, fn)` | Mueve cada punto de unas letras en trazos | Letras que se derriten, se inflan o caminan |
| `rasgar(w, h, {fuerza})` | Valor para `clip-path` | Collage, afiche arrancado |
| `desgastar(l, {cantidad})` | Quita motas de tinta | Sello, serigrafía, tiempo |
| `ruido(semilla)`, `azar(semilla)` | Variación orgánica y repetible | Cambia la semilla y elige el mejor resultado |

- **Fotos:** `const img = await Tecnicas.cargar("foto.jpg")` y dentro de `densidad`, `Tecnicas.cubrir(ctx, img, w, h)`. Solo funciona al exportar, no al abrir el HTML con doble clic. Sube antes el contraste con `ctx.filter = "grayscale(1) contrast(1.6)"`.
- **Letras en trazos:** `npm run trazar -- <marca> "<familia>" <peso> "<texto>"` crea un SVG con una letra por `<path>`. Pégalo dentro del HTML para mover, cortar, unir o deformar cada letra. Corrige a mano los espacios entre letras.
- **Dos tintas:** superpón dos canvas o formas con `mix-blend-mode: multiply` y corre uno 3 a 8 px. Gira cada trama unos 30° respecto de la otra; con ángulos casi iguales aparece muaré, que también puede ser la idea.
- **Fuentes variables:** `font-variation-settings` por letra para que el peso o el ancho siga una curva.
- **Arte generativo complejo:** skill `algorithmic-art`; guarda el resultado como imagen en la pieza.

El texto que hay que leer va siempre como texto HTML normal, encima y sin efectos: sale nítido en el PDF y los avisos de exportación lo revisan. Para imprimir, evita líneas de menos de 0,25 pt y textos pequeños calados sobre tramas.
