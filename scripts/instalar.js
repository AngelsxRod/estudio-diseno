// Última parte del instalador, igual en los tres sistemas. Se puede repetir sin riesgo.
// --agente claude|codex|opencode|ninguno evita la pregunta.
import { spawnSync } from "node:child_process";
import { existsSync, lstatSync, mkdirSync, readFileSync, readdirSync, realpathSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { createInterface } from "node:readline/promises";
import { parseArgs } from "node:util";
import { AGENTES, RAIZ, buscarNavegador, npm, salir } from "./comun.js";

const windows = process.platform === "win32";
const { values } = parseArgs({ options: { agente: { type: "string" } } });

// El ZIP de GitHub convierte los enlaces en archivos de texto en Windows; aquí se rehacen
const origen = join(RAIZ, ".agents/skills");
const enlaces = join(RAIZ, ".claude/skills");
mkdirSync(enlaces, { recursive: true });
for (const skill of readdirSync(origen)) {
  const enlace = join(enlaces, skill);
  try { if (realpathSync(enlace) === realpathSync(join(origen, skill))) continue; } catch {}
  if (lstatSync(enlace, { throwIfNoEntry: false })?.isDirectory())
    salir(`«${enlace}» es una carpeta y debería ser un enlace. Muévela a otro lugar y repite la instalación.`);
  rmSync(enlace, { force: true });
  symlinkSync(windows ? join(origen, skill) : `../../.agents/skills/${skill}`, enlace, "junction");
}

const navegador = await buscarNavegador();
if (navegador) await navegador.close();
else {
  console.log("     No encontré Google Chrome; descargo un navegador para el estudio…");
  const cli = join(RAIZ, "node_modules/playwright-core/cli.js");
  spawnSync(process.execPath, [cli, "install", "chromium"], { stdio: "inherit" });
  const prueba = await buscarNavegador();
  if (!prueba) salir(process.platform === "linux"
    ? `Al navegador le faltan componentes de Linux. Ejecuta esto y repite la instalación:\n  sudo "${process.execPath}" "${cli}" install-deps chromium`
    : "No se pudo preparar el navegador. Instala Google Chrome (google.com/chrome) y repite la instalación.");
  await prueba.close();
}

const opciones = {
  claude: { nombre: "Claude Code", paquete: "@anthropic-ai/claude-code", nota: "con cuenta de Claude" },
  codex: { nombre: "Codex", paquete: "@openai/codex", nota: "con cuenta de ChatGPT" },
  opencode: { nombre: "OpenCode", paquete: "@opencode/cli", nota: "tiene modelos gratis" },
};
const ids = Object.keys(opciones);
const archivo = join(AGENTES, "elegido.txt");
let agente = values.agente;
if (agente && agente !== "ninguno" && !ids.includes(agente)) salir(`Agente no válido: ${agente}`);
if (!agente && existsSync(archivo)) agente = readFileSync(archivo, "utf8").trim();
if (!agente && process.stdin.isTTY) {
  console.log("\n  ¿Con qué inteligencia artificial vas a diseñar?\n");
  ids.forEach((id, i) => console.log(`    ${i + 1}. ${opciones[id].nombre} (${opciones[id].nota})`));
  console.log(`    ${ids.length + 1}. Ya tengo una instalada\n`);
  const lector = createInterface({ input: process.stdin, output: process.stdout });
  while (!agente) {
    const n = Number(await lector.question("  Escribe el número y presiona Enter: "));
    agente = n === ids.length + 1 ? "ninguno" : ids[n - 1];
  }
  lector.close();
}
agente ??= "ninguno";

let lanzador;
if (agente !== "ninguno") {
  const { nombre, paquete } = opciones[agente];
  console.log(`     Instalando ${nombre}…`);
  mkdirSync(AGENTES, { recursive: true });
  const r = npm("npm", ["install", "--prefix", AGENTES, "--no-fund", "--no-audit", "--loglevel=error", paquete], { cwd: AGENTES, stdio: "inherit" });
  const prueba = spawnSync(agente, ["--version"], { encoding: "utf8", shell: windows });
  if (r.status !== 0 || prueba.status !== 0) salir(`No se pudo instalar ${nombre}. Vuelve a intentarlo o elige otro.\n${prueba.stderr ?? ""}`);
  writeFileSync(archivo, agente);
  // Creado en esta computadora, el sistema no lo bloquea como a los archivos descargados
  if (windows) {
    lanzador = "Abrir estudio.cmd";
    writeFileSync(join(RAIZ, lanzador), '@echo off\r\nchcp 65001 >nul\r\ncd /d "%~dp0"\r\ncall estudio.cmd abrir\r\nif errorlevel 1 pause\r\n');
  } else if (process.platform === "darwin") {
    lanzador = "Abrir estudio.command";
    writeFileSync(join(RAIZ, lanzador), '#!/bin/sh\ncd "$(dirname "$0")" && clear && exec sh ./estudio abrir\n', { mode: 0o755 });
  } else {
    lanzador = "Estudio de diseño, en el menú de aplicaciones";
    const menu = join(process.env.XDG_DATA_HOME || join(homedir(), ".local/share"), "applications");
    mkdirSync(menu, { recursive: true });
    const ruta = join(RAIZ, "estudio").replace(/[\\"`$]/g, "\\$&").replaceAll("\\", "\\\\").replaceAll("%", "%%");
    writeFileSync(join(menu, "estudio-diseno.desktop"),
      `[Desktop Entry]\nType=Application\nName=Estudio de diseño\nExec="${ruta}" abrir\nTerminal=true\nCategories=Graphics;\n`);
  }
}

const revision = spawnSync(process.execPath, [join(RAIZ, "scripts/entorno.js")], { stdio: "inherit" });
if (revision.status !== 0) salir("\n  Algo quedó pendiente. Mira la línea marcada con ✗.");
console.log(`\n  ¡Listo! ${lanzador ? `Para diseñar, abre: ${lanzador}` : `Abre esta carpeta con tu agente: ${RAIZ}`}\n`);
