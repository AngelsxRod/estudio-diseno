import { spawnSync } from "node:child_process";
import { chmodSync, existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { delimiter, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

export const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), "..");
export const HYPERFRAMES = JSON.parse(readFileSync(join(RAIZ, "package.json"), "utf8")).config.hyperframes;

const require = createRequire(import.meta.url);
const ejecutables = [];
for (const [paquete, nombre] of [["@ffmpeg-installer/ffmpeg", "ffmpeg"], ["@ffprobe-installer/ffprobe", "ffprobe"]]) {
  try {
    const { path } = require(paquete);
    if (process.platform !== "win32") chmodSync(path, 0o755);
    ejecutables.push(dirname(path));
  } catch {
    if (spawnSync(nombre, ["-version"]).error) console.warn(`Aviso: falta ${nombre}; no se podrá exportar video.`);
  }
}
// Todo lo que lancen los scripts encuentra primero las herramientas del estudio
export const AGENTES = join(RAIZ, ".herramientas/agente");
process.env.PATH = [dirname(process.execPath), join(AGENTES, "node_modules/.bin"), ...ejecutables, process.env.PATH].join(delimiter);

// npm y npx son archivos .cmd en Windows; llamar a su JavaScript funciona igual en los tres sistemas
export function npm(programa, args, opciones = {}) {
  const carpeta = dirname(process.execPath);
  const cli = [join(carpeta, "node_modules/npm/bin"), join(carpeta, "../lib/node_modules/npm/bin"),
    process.env.npm_execpath && dirname(process.env.npm_execpath)]
    .filter(Boolean).map((c) => join(c, `${programa}-cli.js`)).find(existsSync);
  return cli ? spawnSync(process.execPath, [cli, ...args], opciones) : spawnSync(programa, args, opciones);
}

export function salir(mensaje) {
  console.error(mensaje);
  process.exit(1);
}

export const slug = (texto) =>
  texto.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function carpetaMarca(nombre) {
  const id = slug(nombre ?? "");
  const carpeta = join(RAIZ, "marcas", id);
  if (!id || !existsSync(join(carpeta, "MARCA.md")))
    salir(`No existe la marca «${nombre ?? ""}». Créala con: npm run marca -- "<nombre>"`);
  return carpeta;
}

export function formatos() {
  const css = readFileSync(join(RAIZ, "base/lienzo.css"), "utf8");
  return [...css.matchAll(/\[data-formato="([^"]+)"\]\{width:([^;]+);height:([^;}]+)/g)]
    .map(([, nombre, ancho, alto]) => ({ nombre, ancho, alto }));
}

// Google Chrome si está; si no, el Chromium que descarga el instalador
export async function buscarNavegador() {
  // Sin esto, un lienzo no puede leer los píxeles de las imágenes de la carpeta
  const args = ["--allow-file-access-from-files"];
  for (const opciones of [{ channel: "chrome", args }, { args }]) {
    try { return await chromium.launch(opciones); } catch {}
  }
}

export async function abrirNavegador() {
  return (await buscarNavegador()) ?? salir("No hay un navegador para dibujar. Vuelve a ejecutar el instalador.");
}
