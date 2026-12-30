// Extrae logo, colores, fuentes, textos y pantallazos de una web:
// npm run capturar -- <marca> <url>
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { join, relative } from "node:path";
import { HYPERFRAMES, RAIZ, carpetaMarca, salir, slug } from "./comun.js";

const [marca, direccion] = process.argv.slice(2);
if (!marca || !direccion) salir("Uso: npm run capturar -- <marca> <url>");
const url = URL.parse(/^https?:\/\//.test(direccion) ? direccion : `https://${direccion}`);
if (!url) salir(`La dirección no es válida: ${direccion}`);
const destino = join(carpetaMarca(marca), "referencia", `captura-${slug(url.host + url.pathname)}`);
if (existsSync(destino)) salir(`Ya existe ${relative(RAIZ, destino)}. Bórrala para capturar de nuevo.`);

// --skip-vision: las imágenes no se envían a ningún servicio de IA
const r = spawnSync("npx", ["-y", `hyperframes@${HYPERFRAMES}`, "capture", url.href, "-o", destino,
  "--skip-vision", "--max-screenshots", "10", "--json"],
  { encoding: "utf8", env: { ...process.env, DO_NOT_TRACK: "1" }, maxBuffer: 64 * 1024 * 1024 });
const tokens = join(destino, "extracted/tokens.json");
if (r.status !== 0 || !existsSync(tokens)) salir(`La captura falló.\n${r.stderr || r.stdout || r.error?.message}`);
// Son instrucciones para hacer videos; aquí el agente las leería como si fueran del proyecto
for (const archivo of ["CLAUDE.md", "AGENTS.md", ".cursorrules"]) rmSync(join(destino, archivo), { force: true });

const datos = JSON.parse(readFileSync(tokens, "utf8"));
const svgs = join(destino, "assets/svgs");
const lista = (carpeta, filtro) => existsSync(carpeta) ? readdirSync(carpeta).filter((f) => filtro.test(f)) : [];
console.log(`Carpeta: ${relative(RAIZ, destino)}
Título: ${datos.title ?? ""}
Descripción: ${datos.description ?? ""}
Colores: ${(datos.colors ?? []).join(" ")}
Fuentes: ${(datos.fonts ?? []).map((f) => `${f.family} (${f.weights.join(", ")})`).join("; ")}
Posibles logos: ${[...lista(svgs, /^logo/), ...lista(join(destino, "assets"), /logo|icon/i)].join(", ") || "ninguno"}
Mira primero: screenshots/full-page.png, assets/contact-sheet.jpg y extracted/design-styles.json`);
