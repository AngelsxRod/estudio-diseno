import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

export const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), "..");
export const HYPERFRAMES = JSON.parse(readFileSync(join(RAIZ, "package.json"), "utf8")).config.hyperframes;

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

export async function abrirNavegador() {
  try {
    return await chromium.launch({ channel: "chrome" });
  } catch (error) {
    salir(`No se pudo abrir Google Chrome. Comprueba que está instalado.\n${error.message}`);
  }
}
