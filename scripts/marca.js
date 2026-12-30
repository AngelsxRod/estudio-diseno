// Crea la carpeta de una marca: npm run marca -- "Café Luna"
import { cpSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { RAIZ, salir, slug } from "./comun.js";

const nombre = process.argv.slice(2).join(" ").trim();
const id = slug(nombre);
if (!id) salir('Uso: npm run marca -- "<nombre de la marca>"');
const destino = join(RAIZ, "marcas", id);
if (existsSync(destino)) salir(`Ya existe ${relative(RAIZ, destino)}`);
cpSync(join(RAIZ, "marcas/_plantilla"), destino, { recursive: true });
for (const archivo of ["MARCA.md", "marca.css"]) {
  const ruta = join(destino, archivo);
  writeFileSync(ruta, readFileSync(ruta, "utf8").replaceAll("{{NOMBRE}}", () => nombre));
}
console.log(`${relative(RAIZ, destino)}
Aviso: esta marca queda solo en esta computadora; no se sube a GitHub. Haz un respaldo con: npm run respaldo`);
