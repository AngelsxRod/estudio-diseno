// Descarga una familia de Google Fonts con su licencia y la enlaza en marca.css:
// npm run fuente -- <marca> "Libre Franklin" 400 600 [--italica]
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { RAIZ, carpetaMarca, salir, slug } from "./comun.js";

const args = process.argv.slice(2);
const italica = args.includes("--italica");
const [marca, familia, ...resto] = args.filter((a) => a !== "--italica");
const pesos = [...new Set(resto.length ? resto : ["400", "700"])].sort((a, b) => a - b);
if (!marca || !familia || pesos.some((p) => !/^[1-9]\d{1,3}$/.test(p)))
  salir('Uso: npm run fuente -- <marca> "<familia>" [pesos…] [--italica]');
const carpeta = carpetaMarca(marca);
const destino = join(carpeta, "fonts");
mkdirSync(destino, { recursive: true });

const eje = italica
  ? `ital,wght@${[0, 1].flatMap((i) => pesos.map((p) => `${i},${p}`)).join(";")}`
  : `wght@${pesos.join(";")}`;
const consulta = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(familia)}:${eje}&display=block`;
// Con un navegador moderno en la cabecera, Google entrega WOFF2
const respuesta = await fetch(consulta, { headers: { "User-Agent": "Mozilla/5.0 AppleWebKit/537.36 Chrome/130.0 Safari/537.36" } });
if (!respuesta.ok)
  salir(`Google Fonts no tiene «${familia}» con esos pesos${italica ? " e itálica" : ""} (${respuesta.status}).`);

const id = slug(familia);
const archivos = new Map(); // las fuentes variables repiten archivo en todos los pesos
let css = `/* ${familia}, de Google Fonts */\n`;
for (const [, subconjunto, regla] of (await respuesta.text()).matchAll(/\/\* (.+?) \*\/\s*(@font-face \{[^}]+\})/g)) {
  if (subconjunto !== "latin" && subconjunto !== "latin-ext") continue;
  const origen = regla.match(/url\(([^)]+)\)/)[1];
  if (!archivos.has(origen)) {
    const nombre = `${id}-${subconjunto}-${archivos.size + 1}.woff2`;
    const fuente = await fetch(origen);
    if (!fuente.ok) salir(`No se pudo descargar ${origen}`);
    writeFileSync(join(destino, nombre), Buffer.from(await fuente.arrayBuffer()));
    archivos.set(origen, nombre);
  }
  css += regla.replace(origen, archivos.get(origen)) + "\n";
}
if (!archivos.size) salir(`«${familia}» no incluye caracteres latinos.`);
writeFileSync(join(destino, `${id}.css`), css);

const repo = familia.toLowerCase().replace(/[^a-z0-9]/g, "");
let licencia = false;
for (const ruta of [`ofl/${repo}/OFL.txt`, `apache/${repo}/LICENSE.txt`, `ufl/${repo}/UFL.txt`]) {
  const r = await fetch(`https://raw.githubusercontent.com/google/fonts/main/${ruta}`);
  if (!r.ok) continue;
  writeFileSync(join(destino, `${id}-licencia.txt`), await r.text());
  licencia = true;
  break;
}

const hoja = join(carpeta, "marca.css");
const enlace = `@import url("fonts/${id}.css");`;
const actual = readFileSync(hoja, "utf8");
if (!actual.includes(enlace)) writeFileSync(hoja, `${enlace}\n${actual}`);
console.log(`${familia} ${pesos.join(", ")}: ${archivos.size} archivos en ${relative(RAIZ, destino)}, enlazada en marca.css`);
if (!licencia) console.warn("Aviso: no se encontró el archivo de licencia; revísala en fonts.google.com.");
