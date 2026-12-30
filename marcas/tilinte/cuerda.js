// El gesto de la marca: la «l» empuja la cuerda que une las dos «t».
// cuerda({ sube, desde, hasta }) devuelve el SVG del logo con la cuerda tan alta como se pida y tan
// larga como el formato. Medidas en unidades del logo: la línea base es y = 0 y el ancho, unos 2240.
// Solo la «l» toca la cuerda; las «i» y sus puntos guardan siempre la misma distancia.
function cuerda({ sube = 270, desde = -126, hasta = 1710, tinta = "#121212", hilo = "#ff3d14", caja } = {}) {
  const S = 128, G = 62, Y = -531, izquierda = 64, cima = 570, derecha = 1520;
  const alto = (x) => (x <= cima ? Y - (sube * (x - izquierda)) / (cima - izquierda) : Y - (sube * (derecha - x)) / (derecha - cima));
  const punto = (...p) => p.map((n) => n.toFixed(1)).join(" ");
  const i = (x) => {
    const c = x + S / 2, f = Math.hypot(1, alto(c + 1) - alto(c)), baja = (G / 2 + 66) * f;
    return `<path d="M${punto(x, 0)}L${punto(x + S, 0)}L${punto(x + S, alto(x + S) + baja)}L${punto(x, alto(x) + baja)}Z"/>
<circle cx="${c}" cy="${(alto(c) - (G / 2 + 130) * f).toFixed(1)}" r="80"/>`;
  };
  const [x, y, w, h] = caja ?? [desde, Y - sube - 240, Math.max(hasta, 2242) - desde, 240 + sube - Y + 10];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}"><g fill="${tinta}">
${i(294)}${i(718)}
<path d="M506 0L634 0L${punto(634, alto(634))}L${punto(cima, alto(cima))}L${punto(506, alto(506))}Z"/>
<path d="M158.4,0c-87.5,0 -158.4,-70.9 -158.4,-158.4v-542.6h128v527.2c0,30.9 25.1,56 56,56h40v117.8z"/>
<path d="M930,0v-480h236c110.5,0 200,89.5 200,200v280l-128,0v-277.4c0,-49.7 -40.3,-90 -90,-90c-49.7,0 -90,40.3 -90,90v277.4z"/>
<path d="M1614.4,0c-87.5,0 -158.4,-70.9 -158.4,-158.4v-542.6h128v527.2c0,30.9 25.1,56 56,56h40v117.8z"/>
<path d="M1734,-250c0,-140.3 113.7,-254 254,-254c140.3,0 254,113.7 254,254c0,9.5 -0.5,18.8 -1.5,28l-385.8,0c12.9,61.8 67.7,108.2 133.4,108.2c28.8,0 55.6,-9 77.6,-24.2h150.4c-41.4,84.1 -128,142 -228,142c-140.3,0 -254,-113.7 -254,-254zM2108.3,-314c-22.9,-43 -68.2,-72.2 -120.3,-72.2c-52.1,0 -97.4,29.3 -120.3,72.2z"/>
</g><path fill="none" stroke="${hilo}" stroke-width="${G}" stroke-linejoin="round" d="M${punto(desde, Y)}L${punto(izquierda, Y)}L${punto(cima, Y - sube)}L${punto(derecha, Y)}L${punto(hasta, Y)}"/></svg>`;
}
