// Guarda todas las marcas, con sus diseños finales, en un ZIP con la fecha:
// npm run respaldo [-- "<carpeta de destino>"]
import { closeSync, existsSync, mkdirSync, openSync, readFileSync, readdirSync, renameSync, rmSync, statSync, writeSync } from "node:fs";
import { homedir } from "node:os";
import { join, relative, resolve, sep } from "node:path";
import { Zip, ZipDeflate } from "fflate";
import { RAIZ, salir } from "./comun.js";

const origen = join(RAIZ, "marcas");
const destino = resolve(process.argv[2] ?? join(homedir(), "Respaldos del estudio"));
if (destino === RAIZ || destino.startsWith(RAIZ + sep)) salir("Elige una carpeta fuera del estudio: si se borra el estudio, se perdería también el respaldo.");
const marcas = readdirSync(origen, { withFileTypes: true })
  .filter((d) => d.isDirectory() && !["_plantilla", "ejemplo-zanate", "tilinte"].includes(d.name)).map((d) => d.name);
if (!marcas.length) salir("Todavía no hay marcas que respaldar.");
const archivos = marcas.flatMap((m) => readdirSync(join(origen, m), { recursive: true, withFileTypes: true })
  .filter((f) => f.isFile() && f.name !== ".DS_Store").map((f) => join(f.parentPath, f.name)));
// El formato ZIP simple no admite más de 4 GB
if (archivos.reduce((t, a) => t + statSync(a).size, 0) > 3.9e9)
  salir(`Las marcas pesan más de 4 GB. Copia a mano esta carpeta: ${origen}`);

mkdirSync(destino, { recursive: true });
const ahora = new Date();
const fecha = new Date(ahora - ahora.getTimezoneOffset() * 60000).toISOString().slice(0, 19).replace("T", "-").replaceAll(":", "");
const final = join(destino, `marcas-${fecha}.zip`);
if (existsSync(final)) salir(`Ya existe ${final}`);
const parcial = `${final}.parcial`;
const fd = openSync(parcial, "w");
try {
  const zip = new Zip((error, datos) => { if (error) throw error; writeSync(fd, datos); });
  for (const archivo of archivos) {
    const entrada = new ZipDeflate(relative(origen, archivo).split(sep).join("/"), { level: 1 });
    entrada.mtime = statSync(archivo).mtime;
    zip.add(entrada);
    entrada.push(readFileSync(archivo), true);
  }
  zip.end();
  closeSync(fd);
  renameSync(parcial, final);
} catch (error) {
  rmSync(parcial, { force: true });
  salir(`No se pudo hacer el respaldo: ${error.message}`);
}
console.log(`Respaldo listo: ${final}
Marcas: ${marcas.join(", ")} (${archivos.length} archivos)
Guarda una copia en la nube o en un disco externo: si esta computadora falla, un respaldo que solo está aquí también se pierde.`);
