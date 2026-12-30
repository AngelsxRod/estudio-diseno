// Exporta una pieza animada a MP4. El HTML define DURATION (segundos) y render(t):
// npm run video -- <design.html> [--fps 30]
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, relative, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";
import { RAIZ, abrirNavegador, salir } from "./comun.js";

const { values, positionals } = parseArgs({ allowPositionals: true, options: { fps: { type: "string", default: "30" } } });
const html = resolve(positionals[0] ?? "");
const fps = Number(values.fps);
if (positionals.length !== 1 || !existsSync(html) || !(fps >= 1 && fps <= 60))
  salir("Uso: npm run video -- <design.html> [--fps 30]");
const salida = join(dirname(html), "salida");
mkdirSync(salida, { recursive: true });
const cuadros = mkdtempSync(join(tmpdir(), "estudio-"));
const navegador = await abrirNavegador();
try {
  const abrir = async () => {
    const pagina = await navegador.newPage({ viewport: { width: 2700, height: 2000 } });
    await pagina.goto(pathToFileURL(html).href, { waitUntil: "networkidle" });
    await pagina.evaluate(() => document.fonts.ready);
    return pagina;
  };
  const primera = await abrir();
  const duracion = await primera.evaluate("typeof DURATION === 'number' && typeof render === 'function' ? DURATION : 0");
  if (!(duracion > 0)) throw new Error("El HTML debe definir DURATION (segundos) y render(t).");
  const total = Math.round(duracion * fps);
  let siguiente = 0;
  // Cada página dibuja cuadros sueltos, por eso render(t) no puede depender del cuadro anterior
  const trabajar = async (pagina) => {
    const lienzo = pagina.locator(".canvas").first();
    while (siguiente < total) {
      const i = siguiente++;
      await pagina.evaluate(`render(${i / fps})`);
      await lienzo.screenshot({ path: join(cuadros, `${String(i).padStart(5, "0")}.jpg`), type: "jpeg", quality: 95 });
    }
  };
  await Promise.all([primera, ...(await Promise.all([abrir(), abrir(), abrir()]))].map(trabajar));
  const archivo = join(salida, "pieza.mp4");
  const r = spawnSync("ffmpeg", ["-nostdin", "-v", "error", "-y", "-framerate", String(fps), "-i", join(cuadros, "%05d.jpg"),
    "-vf", "crop=trunc(iw/2)*2:trunc(ih/2)*2,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p",
    "-c:v", "libx264", "-crf", "17", "-preset", "medium",
    "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-movflags", "+faststart", archivo], { encoding: "utf8" });
  if (r.status !== 0) throw new Error(`FFmpeg falló: ${r.stderr || r.error?.message}`);
  console.log(relative(RAIZ, archivo));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await navegador.close();
  rmSync(cuadros, { recursive: true, force: true });
}
