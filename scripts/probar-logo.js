// Lámina con las pruebas que rompen un logo débil: npm run probar-logo -- <logo.svg|png> [#fondo] [#fondo-oscuro]
import { existsSync, readFileSync } from "node:fs";
import { basename, dirname, extname, join, relative, resolve } from "node:path";
import { RAIZ, abrirNavegador, salir } from "./comun.js";

const [archivo, claro = "#ffffff", oscuro = "#111111"] = process.argv.slice(2);
const tipos = { ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp" };
const ruta = resolve(archivo ?? "");
if (!archivo || !existsSync(ruta) || !tipos[extname(ruta).toLowerCase()] || ![claro, oscuro].every((c) => /^#[0-9a-f]{3,8}$/i.test(c)))
  salir("Uso: npm run probar-logo -- <logo.svg|png|webp> [#fondo-claro] [#fondo-oscuro]");
const src = `data:${tipos[extname(ruta).toLowerCase()]};base64,${readFileSync(ruta).toString("base64")}`;
const img = (estilo = "") => `<img src="${src}" style="${estilo}">`;
const pruebas = [
  ["Original", claro, img("height:150px")],
  ["Sobre fondo oscuro, sin adaptar", oscuro, img("height:150px")],
  ["Una tinta", "#fff", img("height:150px;filter:brightness(0)")],
  ["Una tinta, invertido", "#000", img("height:150px;filter:brightness(0) invert(1)")],
  ["96, 48, 24 y 16 px de alto", claro, [96, 48, 24, 16].map((h) => img(`height:${h}px`)).join("")],
  ["Círculo de perfil, a 40 y 110 px", "#e9e9e9", [110, 40].map((d) => `<span style="width:${d}px;height:${d}px;border-radius:50%;background:${claro};display:grid;place-items:center;overflow:hidden">${img(`width:${d * 0.68}px;height:${d * 0.68}px;object-fit:contain`)}</span>`).join("")],
  ["Visto de reojo", claro, img("height:150px;filter:blur(7px)")],
  ["De cabeza: ¿aparece otra cosa?", claro, img("height:150px;transform:rotate(180deg)")],
  ["Sello o bordado: detalle perdido", "#fff", img("height:150px;filter:brightness(0) url(#tosco)")],
];
const navegador = await abrirNavegador();
const pagina = await navegador.newPage({ viewport: { width: 1620, height: 1140 } });
await pagina.setContent(`<style>*{box-sizing:border-box}body{margin:0;display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:380px;font:15px system-ui}
figure{margin:0;position:relative;display:flex;flex-wrap:wrap;align-content:center;gap:22px 28px;align-items:center;justify-content:center;border:1px solid #bbb;overflow:hidden}
figcaption{position:absolute;left:0;bottom:0;background:#fff;color:#000;padding:6px 10px}img{max-width:440px;object-fit:contain}</style>
<svg width="0" height="0" style="position:absolute"><filter id="tosco"><feGaussianBlur stdDeviation="3.2"/><feComponentTransfer><feFuncA type="linear" slope="14" intercept="-6.5"/></feComponentTransfer></filter></svg>
${pruebas.map(([t, f, c]) => `<figure style="background:${f}">${c}<figcaption>${t}</figcaption></figure>`).join("")}`);
await pagina.evaluate(() => Promise.all([...document.images].map((i) => i.decode())));
const destino = join(dirname(ruta), `${basename(ruta, extname(ruta))}-pruebas.png`);
await pagina.screenshot({ path: destino });
await navegador.close();
console.log(relative(RAIZ, destino));
