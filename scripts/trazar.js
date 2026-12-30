// Convierte texto en trazos SVG, una letra por <path>, para logos y rotulación:
// npm run trazar -- <marca> "<familia>" <peso> "<texto>" [--salida logos/nombre.svg]
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { parseArgs } from "node:util";
import * as fontkit from "fontkit";
import { RAIZ, carpetaMarca, salir, slug } from "./comun.js";

const { values, positionals } = parseArgs({ allowPositionals: true, options: { salida: { type: "string" } } });
const [marca, familia, peso, texto] = positionals;
if (!marca || !familia || !/^\d+$/.test(peso ?? "") || !texto)
  salir('Uso: npm run trazar -- <marca> "<familia>" <peso> "<texto>" [--salida logos/nombre.svg]');
const carpeta = carpetaMarca(marca);
let css;
try { css = readFileSync(join(carpeta, "fonts", `${slug(familia)}.css`), "utf8"); }
catch { salir(`Falta la fuente. Descárgala con: npm run fuente -- ${marca} "${familia}" ${peso}`); }
const reglas = [...css.matchAll(/@font-face \{[^}]+\}/g)].map((m) => m[0])
  .filter((r) => /font-style: normal/.test(r) && r.includes(`font-weight: ${peso};`));
if (!reglas.length) salir(`«${familia}» no tiene descargado el peso ${peso}.`);
const fuentes = reglas.map((r) => {
  const f = fontkit.openSync(join(carpeta, "fonts", r.match(/url\(([^)]+)\)/)[1]));
  return f.variationAxes?.wght ? f.getVariation({ wght: Number(peso) }) : f;
});
const fuente = fuentes.find((f) => [...texto].every((c) => f.hasGlyphForCodePoint(c.codePointAt(0))));
if (!fuente) salir("Ningún archivo de la fuente tiene todas las letras de ese texto.");

const { glyphs, positions } = fuente.layout(texto);
const k = 1000 / fuente.unitsPerEm;
let x = 0;
const caja = [Infinity, Infinity, -Infinity, -Infinity];
const letras = glyphs.map((g, i) => {
  const p = positions[i];
  const trazo = g.path.transform(k, 0, 0, -k, (x + p.xOffset) * k, -p.yOffset * k);
  x += p.xAdvance;
  if (!trazo.commands.length) return "";
  const b = trazo.bbox;
  caja[0] = Math.min(caja[0], b.minX); caja[1] = Math.min(caja[1], b.minY);
  caja[2] = Math.max(caja[2], b.maxX); caja[3] = Math.max(caja[3], b.maxY);
  return `  <path d="${trazo.toSVG()}"/>`;
}).filter(Boolean);
if (!letras.length) salir("Ese texto no tiene nada que dibujar.");
const [x0, y0, x1, y1] = caja.map((v) => Math.round(v * 100) / 100);
const destino = resolve(carpeta, values.salida ?? `logos/${slug(texto) || "texto"}-trazos.svg`);
if (!destino.startsWith(carpeta + sep)) salir("La salida debe quedar dentro de la carpeta de la marca.");
mkdirSync(dirname(destino), { recursive: true });
writeFileSync(destino, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x0} ${y0} ${(x1 - x0).toFixed(2)} ${(y1 - y0).toFixed(2)}">\n${letras.join("\n")}\n</svg>\n`);
console.log(relative(RAIZ, destino));
