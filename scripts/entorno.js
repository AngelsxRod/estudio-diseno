// Comprueba que todo lo necesario funciona: npm run entorno
import { spawnSync } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { RAIZ, buscarNavegador } from "./comun.js";

const informe = (ok, nombre) => {
  console.log(`  ${ok ? "✓" : "✗"} ${nombre}`);
  if (!ok) process.exitCode = 1;
};
informe(Number(process.versions.node.split(".")[0]) >= 22, "Motor del estudio (Node 22 o superior)");
const navegador = await buscarNavegador();
informe(navegador, "Navegador para dibujar y exportar");
await navegador?.close();
informe(["ffmpeg", "ffprobe"].every((p) => spawnSync(p, ["-version"]).status === 0), "Exportación de video");
const skills = readdirSync(join(RAIZ, ".agents/skills"));
informe(skills.every((s) => existsSync(join(RAIZ, ".claude/skills", s, "SKILL.md"))), `${skills.length} guías de diseño para la IA`);
if (process.exitCode) console.log("  Para reparar lo que falta, vuelve a ejecutar el instalador.");
