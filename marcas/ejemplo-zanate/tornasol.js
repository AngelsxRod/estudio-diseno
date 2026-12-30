// El gesto de la marca: una palabra repetida en dos tintas que vibran desde el ojo.
// Donde coinciden se ve el negro de la pluma; donde no, su tornasol.
function tornasol(violeta, verde, filas, ojo, { paso = 7, fuerza = 1 } = {}) {
  const T = Tecnicas;
  const a = T.lienzo(violeta), b = T.lienzo(verde), { w, h } = a;
  const d = T.densidad(w, h, (ctx) => {
    ctx.font = '400 300px "Dela Gothic One"';
    for (const { texto, x = 0, y, ancho = w, alto } of filas) {
      const m = ctx.measureText(texto);
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(ancho / (m.actualBoundingBoxLeft + m.actualBoundingBoxRight), alto / (m.actualBoundingBoxAscent + m.actualBoundingBoxDescent));
      ctx.fillText(texto, m.actualBoundingBoxLeft, m.actualBoundingBoxAscent);
      ctx.restore();
    }
  });
  const onda = (fase, signo) => (x, y) => {
    const r = Math.hypot(x - ojo.x, y - ojo.y);
    return signo * fuerza * paso * (0.3 + 1.9 * Math.exp(-r / (w * 0.42))) * Math.sin(r / (w * 0.036) + fase);
  };
  a.ctx.fillStyle = "#5a1fe0"; b.ctx.fillStyle = "#00c08b";
  T.lineas(a, d, { paso, minimo: 0, maximo: 0.94, onda: onda(0, 1), detalle: 1.5 });
  T.lineas(b, d, { paso, minimo: 0, maximo: 0.94, onda: onda(1.3, -1), detalle: 1.5 });
}
