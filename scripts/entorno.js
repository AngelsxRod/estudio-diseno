// Comprueba que la computadora tiene lo necesario: npm run entorno
import { spawnSync } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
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

const skills = readdirSync(join(RAIZ, ".agents/skills"));
const sinEnlace = skills.filter((s) => !existsSync(join(RAIZ, ".claude/skills", s, "SKILL.md")));
informe(!sinEnlace.length, `${skills.length} skills enlazadas para Claude Code`,
  `faltan ${sinEnlace.join(", ")}. En Windows, activa los enlaces simbólicos de Git y vuelve a clonar`);
process.exitCode = falta ? 1 : 0;
