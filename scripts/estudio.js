// Lo llaman ./estudio y estudio.cmd, para usar el estudio sin tener Node en el sistema
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { AGENTES, RAIZ, salir } from "./comun.js";

const [comando = "abrir", ...args] = process.argv.slice(2);
if (comando === "abrir") {
  const archivo = join(AGENTES, "elegido.txt");
  if (!existsSync(archivo)) salir("No hay un agente instalado. Vuelve a ejecutar el instalador, o abre esta carpeta con el tuyo.");
  const r = spawnSync(readFileSync(archivo, "utf8").trim(), args, { cwd: RAIZ, stdio: "inherit", shell: process.platform === "win32" });
  process.exitCode = r.status ?? 1;
} else {
  const { scripts } = JSON.parse(readFileSync(join(RAIZ, "package.json"), "utf8"));
  const script = scripts[comando]?.match(/^node (scripts\/[\w-]+\.js)$/)?.[1];
  if (!script) salir(`No existe «${comando}». Comandos: abrir, ${Object.keys(scripts).filter((s) => s !== "test").join(", ")}`);
  process.exitCode = spawnSync(process.execPath, [resolve(RAIZ, script), ...args], { stdio: "inherit" }).status ?? 1;
}
