// Crea el archivo de una pieza: npm run pieza -- <marca> <pieza> [formato] [cantidad]
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { RAIZ, carpetaMarca, formatos, salir, slug } from "./comun.js";

const [marca, nombre, formato = "post", cantidad = "1"] = process.argv.slice(2);
const validos = formatos().map((f) => f.nombre);
const n = Number(cantidad);
if (!marca || !slug(nombre ?? "") || !validos.includes(formato) || !Number.isInteger(n) || n < 1)
  salir(`Uso: npm run pieza -- <marca> <pieza> [formato] [cantidad]\nFormatos: ${validos.join(", ")}`);
const carpeta = join(carpetaMarca(marca), "piezas", slug(nombre));
if (existsSync(carpeta)) salir(`Ya existe ${relative(RAIZ, carpeta)}`);
const lienzos = Array.from({ length: n }, (_, i) => {
  const id = n === 1 ? slug(nombre) : `lamina-${String(i + 1).padStart(2, "0")}`;
  return `<section class="canvas" data-formato="${formato}" data-name="${id}">\n</section>`;
});
mkdirSync(carpeta, { recursive: true });
writeFileSync(join(carpeta, "design.html"), `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<title>${slug(nombre)}</title>
<link rel="stylesheet" href="../../../../base/lienzo.css">
<link rel="stylesheet" href="../../marca.css">
<style>
</style>
</head>
<body>
${lienzos.join("\n")}
</body>
</html>
`);
console.log(relative(RAIZ, join(carpeta, "design.html")));
