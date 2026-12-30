// Contraste WCAG. Dos colores:  npm run contraste -- "#ffffff" "#2f55ff"
// Todos los de una marca:       npm run contraste -- <marca>
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { carpetaMarca, salir } from "./comun.js";

function luminancia(hex) {
  let h = hex.replace("#", "");
  if (h.length === 3) h = [...h].map((c) => c + c).join("");
  if (!/^[0-9a-f]{6}$/i.test(h)) throw new Error(`Color no válido: ${hex}`);
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contraste(a, b) {
  const [claro, oscuro] = [luminancia(a), luminancia(b)].sort((x, y) => y - x);
  return (claro + 0.05) / (oscuro + 0.05);
}

const uso = (c) => (c >= 4.5 ? "todo el texto" : c >= 3 ? "solo texto grande" : "no usar en texto");

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const [a, b] = process.argv.slice(2);
  if (!a) salir('Uso: npm run contraste -- "<color>" "<color>"  |  npm run contraste -- <marca>');
  if (b) {
    const c = contraste(a, b);
    console.log(`${c.toFixed(2)}  ${uso(c)}`);
  } else {
    const css = readFileSync(join(carpetaMarca(a), "marca.css"), "utf8");
    const colores = [...css.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6}|#[0-9a-f]{3})\b/gi)];
    for (const [i, [, n1, c1]] of colores.entries())
      for (const [, n2, c2] of colores.slice(i + 1)) {
        const c = contraste(c1, c2);
        if (c >= 3) console.log(`${c.toFixed(2).padStart(5)}  ${n1} + ${n2}: ${uso(c)}`);
      }
  }
}
