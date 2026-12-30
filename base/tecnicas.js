/* Técnicas gráficas para piezas del estudio. Se enlaza con <script src="../../../../base/tecnicas.js"></script>.
   Todo sale de una «densidad»: una función (x, y) → 0…1 que dice cuánta tinta hay en cada punto.
   Se obtiene de un texto, un SVG o una foto, y se vuelve a dibujar como trama, líneas, puntos o contornos. */
const Tecnicas = (() => {
  // Azar repetible: la misma semilla da siempre la misma pieza
  const azar = (semilla = 1) => () => {
    semilla = (semilla + 0x6d2b79f5) | 0;
    let t = Math.imul(semilla ^ (semilla >>> 15), 1 | semilla);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  // Ruido suave de −1 a 1, para que las deformaciones parezcan orgánicas
  const ruido = (semilla = 1) => {
    const r = azar(semilla);
    const tabla = Float32Array.from({ length: 65536 }, () => r() * 2 - 1);
    const v = (x, y) => tabla[(x & 255) | ((y & 255) << 8)];
    const s = (t) => t * t * (3 - 2 * t);
    return (x, y = 0) => {
      const X = Math.floor(x), Y = Math.floor(y), u = s(x - X), w = s(y - Y);
      const a = v(X, Y) + (v(X + 1, Y) - v(X, Y)) * u;
      const b = v(X, Y + 1) + (v(X + 1, Y + 1) - v(X, Y + 1)) * u;
      return a + (b - a) * w;
    };
  };

  // Prepara un <canvas> del tamaño de su caja, nítido a cualquier --escala
  const lienzo = (canvas) => {
    const w = canvas.offsetWidth, h = canvas.offsetHeight, k = Math.max(2, window.devicePixelRatio);
    canvas.width = w * k; canvas.height = h * k;
    const ctx = canvas.getContext("2d");
    ctx.scale(k, k);
    return { ctx, w, h };
  };

  // densidad(w, h, ctx => dibujar en negro). Lo oscuro es tinta. desenfoque suaviza los bordes
  const densidad = (w, h, dibujar, { desenfoque = 0 } = {}) => {
    const c = document.createElement("canvas");
    c.width = Math.ceil(w); c.height = Math.ceil(h);
    const ctx = c.getContext("2d", { willReadFrequently: true });
    ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, c.width, c.height);
    ctx.fillStyle = "#000";
    if (desenfoque) ctx.filter = `blur(${desenfoque}px)`;
    dibujar(ctx, w, h);
    const { data } = ctx.getImageData(0, 0, c.width, c.height);
    return (x, y) => {
      const X = Math.round(x), Y = Math.round(y);
      if (X < 0 || Y < 0 || X >= c.width || Y >= c.height) return 0;
      const i = (Y * c.width + X) * 4;
      return 1 - (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) / 255;
    };
  };

  // Foto o SVG recortado para llenar la caja: ctx => cubrir(ctx, await cargar("foto.jpg"), w, h)
  const cargar = async (ruta) => { const i = new Image(); i.src = ruta; await i.decode(); return i; };
  const cubrir = (ctx, img, w, h) => {
    const k = Math.max(w / img.width, h / img.height);
    ctx.drawImage(img, (w - img.width * k) / 2, (h - img.height * k) / 2, img.width * k, img.height * k);
  };

  // Recorre una retícula girada que cubre todo el lienzo
  const reticula = (w, h, paso, angulo, fn) => {
    const a = (angulo * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a), R = Math.hypot(w, h) / 2 + paso;
    for (let v = -R; v <= R; v += paso)
      for (let u = -R; u <= R; u += paso) {
        const x = w / 2 + u * c - v * s, y = h / 2 + u * s + v * c;
        if (x > -paso && y > -paso && x < w + paso && y < h + paso) fn(x, y);
      }
  };

  // Semitono de imprenta. dibujarPunto(ctx, x, y, radio, d) cambia el punto por cualquier forma
  const semitono = ({ ctx, w, h }, d, { paso = 10, angulo = 45, maximo = 0.72, dibujarPunto } = {}) =>
    reticula(w, h, paso, angulo, (x, y) => {
      const valor = d(x, y);
      if (valor < 0.03) return;
      const r = Math.sqrt(valor) * paso * maximo;
      if (dibujarPunto) return dibujarPunto(ctx, x, y, r, valor);
      ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
    });

  // Grabado: líneas que engordan donde hay tinta. onda(x, y) las desplaza
  const lineas = ({ ctx, w, h }, d, { paso = 8, angulo = 0, minimo = 0.06, maximo = 0.86, onda = () => 0, detalle = 2 } = {}) => {
    const a = (angulo * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a), R = Math.hypot(w, h) / 2 + paso;
    for (let v = -R; v <= R; v += paso) {
      const arriba = [], abajo = [];
      for (let u = -R; u <= R; u += detalle) {
        const x = w / 2 + u * c - v * s, y = h / 2 + u * s + v * c, o = onda(x, y);
        const g = (minimo + (maximo - minimo) * d(x, y)) * paso / 2;
        arriba.push([x - s * (o - g), y + c * (o - g)]);
        abajo.push([x - s * (o + g), y + c * (o + g)]);
      }
      ctx.beginPath();
      for (const [x, y] of arriba) ctx.lineTo(x, y);
      for (const [x, y] of abajo.reverse()) ctx.lineTo(x, y);
      ctx.fill();
    }
  };

  // Curvas de nivel, como un mapa. Con desenfoque alto en la densidad salen ecos alrededor de la forma
  const contornos = ({ ctx, w, h }, d, { niveles = 12, paso = 3 } = {}) => {
    ctx.beginPath();
    for (let n = 1; n <= niveles; n++) {
      const z = n / (niveles + 1);
      for (let y = 0; y < h; y += paso)
        for (let x = 0; x < w; x += paso) {
          const e = [[x, y], [x + paso, y], [x + paso, y + paso], [x, y + paso]], v = e.map(([a, b]) => d(a, b) - z);
          const cortes = [];
          for (let i = 0; i < 4; i++) {
            const j = (i + 1) % 4;
            if (v[i] < 0 === v[j] < 0) continue;
            const t = v[i] / (v[i] - v[j]);
            cortes.push([e[i][0] + (e[j][0] - e[i][0]) * t, e[i][1] + (e[j][1] - e[i][1]) * t]);
          }
          for (let i = 0; i + 1 < cortes.length; i += 2) { ctx.moveTo(...cortes[i]); ctx.lineTo(...cortes[i + 1]); }
        }
    }
    ctx.stroke();
  };

  // Reparte objetos dentro de la forma sin encimarlos: fn(x, y, radio, i)
  const repartir = ({ w, h }, d, fn, { cantidad = 1500, menor = 4, mayor = 40, semilla = 1, intentos = 60 } = {}) => {
    const r = azar(semilla), puestos = [], lado = mayor * 2, celdas = new Map();
    for (let i = 0; i < cantidad; i++) {
      const objetivo = mayor * (1 - i / cantidad) ** 2 + menor;
      for (let k = 0; k < intentos; k++) {
        const x = r() * w, y = r() * h;
        if (d(x, y) < 0.5 || [0, 1, 2, 3, 4, 5, 6, 7].some((q) => d(x + objetivo * Math.cos(q * 0.785), y + objetivo * Math.sin(q * 0.785)) < 0.5)) continue;
        const cx = Math.floor(x / lado), cy = Math.floor(y / lado);
        let choca = false;
        for (let a = -1; a <= 1 && !choca; a++) for (let b = -1; b <= 1 && !choca; b++)
          choca = (celdas.get(`${cx + a},${cy + b}`) ?? []).some(([X, Y, R]) => Math.hypot(X - x, Y - y) < R + objetivo);
        if (choca) continue;
        const clave = `${cx},${cy}`;
        if (!celdas.has(clave)) celdas.set(clave, []);
        celdas.get(clave).push([x, y, objetivo]);
        puestos.push([x, y, objetivo]);
        break;
      }
    }
    puestos.forEach(([x, y, R], i) => fn(x, y, R, i));
  };

  // Deforma los trazos de un SVG (por ejemplo, de «npm run trazar») punto por punto: fn(x, y) → [x, y]
  const deformar = (svg, fn, { detalle = 2 } = {}) => {
    for (const p of svg.querySelectorAll("path")) {
      const partes = p.getAttribute("d").match(/M[^M]*/g) ?? [];
      const medidor = document.createElementNS("http://www.w3.org/2000/svg", "path");
      p.setAttribute("d", partes.map((parte) => {
        medidor.setAttribute("d", parte);
        const largo = medidor.getTotalLength(), n = Math.max(3, Math.ceil(largo / detalle));
        return `M${Array.from({ length: n }, (_, i) => {
          const { x, y } = medidor.getPointAtLength((largo * i) / n);
          return fn(x, y).map((c) => c.toFixed(2)).join(" ");
        }).join("L")}Z`;
      }).join(""));
    }
  };

  // Polígono de papel rasgado para clip-path: el.style.clipPath = rasgar(w, h)
  const rasgar = (w, h, { fuerza = 10, paso = 7, semilla = 1 } = {}) => {
    const n = ruido(semilla), r = azar(semilla), puntos = [];
    const borde = (t) => fuerza * (0.55 + 0.45 * n(t / 38, semilla)) + r() * fuerza * 0.35;
    for (let x = fuerza; x < w - fuerza; x += paso) puntos.push([x, borde(x)]);
    for (let y = fuerza; y < h - fuerza; y += paso) puntos.push([w - borde(y + 999), y]);
    for (let x = w - fuerza; x > fuerza; x -= paso) puntos.push([x, h - borde(x + 1999)]);
    for (let y = h - fuerza; y > fuerza; y -= paso) puntos.push([borde(y + 2999), y]);
    return `polygon(${puntos.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(",")})`;
  };

  // Desgaste de tinta: borra motas de lo ya dibujado en el lienzo
  const desgastar = ({ ctx, w, h }, { cantidad = 0.25, escala = 60, semilla = 1 } = {}) => {
    const r = azar(semilla), n = ruido(semilla);
    ctx.save(); ctx.globalCompositeOperation = "destination-out";
    for (let i = 0; i < (w * h) / 14; i++) {
      const x = r() * w, y = r() * h;
      if (n(x / escala, y / escala) * 0.5 + 0.5 < cantidad + r() * 0.25) { ctx.beginPath(); ctx.arc(x, y, r() ** 3 * 2.2 + 0.25, 0, 7); ctx.fill(); }
    }
    ctx.restore();
  };

  return { azar, ruido, lienzo, densidad, cargar, cubrir, semitono, lineas, contornos, repartir, deformar, rasgar, desgastar };
})();
