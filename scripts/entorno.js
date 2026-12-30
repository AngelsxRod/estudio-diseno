// Comprueba que la computadora tiene lo necesario: npm run entorno
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { RAIZ } from "./comun.js";
import { chromium } from "playwright-core";

let falta = false;
const informe = (ok, nombre, ayuda) => {
  console.log(`${ok ? "✓" : "✗"} ${nombre}${ok ? "" : `: ${ayuda}`}`);
  falta ||= !ok;
};
informe(Number(process.versions.node.split(".")[0]) >= 22, `Node ${process.versions.node}`, "se necesita la versión 22 o superior");
const chrome = await chromium.launch({ channel: "chrome" }).then((n) => n.close().then(() => true), () => false);
informe(chrome, "Google Chrome", "instálalo desde google.com/chrome");
informe(spawnSync("ffmpeg", ["-version"]).status === 0, "FFmpeg (video)", "brew install ffmpeg");

const { enabledPlugins } = JSON.parse(readFileSync(join(RAIZ, ".claude/settings.json"), "utf8"));
const lista = spawnSync("claude", ["plugin", "list", "--json"], { cwd: RAIZ, encoding: "utf8" });
let instalados = [];
try { instalados = JSON.parse(lista.stdout); } catch {}
for (const id of Object.keys(enabledPlugins).filter((p) => enabledPlugins[p]))
  informe(instalados.some((p) => p.id === id && p.enabled && (!p.projectPath || p.projectPath === RAIZ)), `Plugin ${id}`,
    `claude plugin install ${id} --scope project`);
process.exitCode = falta ? 1 : 0;
