// Colores dominantes de una imagen (logo, foto, etiqueta): npm run paleta -- <imagen> [cantidad]
import sharp from "sharp";
import { pathToFileURL } from "node:url";
import { salir } from "./comun.js";

export async function paleta(imagen, cantidad = 8) {
  const { data } = await sharp(imagen).resize(200, 200, { fit: "inside", withoutEnlargement: true })
    .ensureAlpha().toColourspace("srgb").raw().toBuffer({ resolveWithObject: true });
  const grupos = new Map();
  let total = 0;
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 200) continue;
    const [r, g, b] = data.subarray(i, i + 3);
    const clave = `${r >> 4},${g >> 4},${b >> 4}`;
    const grupo = grupos.get(clave) ?? { n: 0, r: 0, g: 0, b: 0 };
    grupo.n++; grupo.r += r; grupo.g += g; grupo.b += b; total++;
    grupos.set(clave, grupo);
  }
  const elegidos = [];
  for (const { n, r, g, b } of [...grupos.values()].sort((x, y) => y.n - x.n)) {
    const rgb = [r / n, g / n, b / n].map(Math.round);
    const cercano = elegidos.find((e) => Math.hypot(...e.rgb.map((v, i) => v - rgb[i])) < 40);
    if (cercano) cercano.n += n;
    else elegidos.push({ rgb, n });
  }
  return elegidos.sort((x, y) => y.n - x.n).slice(0, cantidad).map(({ rgb, n }) => ({
    hex: `#${rgb.map((v) => v.toString(16).padStart(2, "0")).join("")}`,
    porcentaje: Math.round((n / total) * 1000) / 10,
  }));
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const [imagen, cantidad] = process.argv.slice(2);
  if (!imagen) salir("Uso: npm run paleta -- <imagen> [cantidad]");
  for (const c of await paleta(imagen, Number(cantidad) || 8)) console.log(`${c.hex}  ${c.porcentaje} %`);
}
