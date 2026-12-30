// Exporta cada .canvas de una pieza y avisa de lo que se ve mal:
// npm run exportar -- <design.html> [--pdf] [--escala 2] [--transparente]
import { existsSync, mkdirSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";
import { RAIZ, abrirNavegador, salir } from "./comun.js";

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { pdf: { type: "boolean" }, escala: { type: "string", default: "1" }, transparente: { type: "boolean" } },
});
const html = resolve(positionals[0] ?? "");
const escala = Number(values.escala);
if (positionals.length !== 1 || !existsSync(html) || !(escala > 0 && escala <= 4))
  salir("Uso: npm run exportar -- <design.html> [--pdf] [--escala 1-4] [--transparente]");
const salida = join(dirname(html), "salida");
mkdirSync(salida, { recursive: true });

const errores = [];
const navegador = await abrirNavegador();
const pagina = await navegador.newPage({ viewport: { width: 2700, height: 2000 }, deviceScaleFactor: escala });
pagina.on("requestfailed", (r) => errores.push(`No carga: ${r.url()}`));
pagina.on("response", (r) => r.status() >= 400 && errores.push(`No carga (${r.status()}): ${r.url()}`));
pagina.on("pageerror", (e) => errores.push(`Error de JavaScript: ${e.message}`));
await pagina.goto(pathToFileURL(html).href, { waitUntil: "networkidle" });
await pagina.evaluate(() => document.fonts.ready);
if (values.transparente)
  await pagina.addStyleTag({ content: "html,body,.canvas{background:transparent!important}" });

const { lienzos, avisos } = await pagina.evaluate(() => {
  const avisos = new Set();
  const cargadas = new Set([...document.fonts].filter((f) => f.status === "loaded").map((f) => f.family.replace(/["']/g, "")));
  const genericas = /^(serif|sans-serif|monospace|cursive|system-ui|ui-[\w-]+|-apple-system)$/;
  const lienzos = [...document.querySelectorAll(".canvas")].map((lienzo, i) => {
    const caja = lienzo.getBoundingClientRect();
    const nombre = lienzo.dataset.name || `lamina-${String(i + 1).padStart(2, "0")}`;
    const textos = document.createTreeWalker(lienzo, NodeFilter.SHOW_TEXT);
    while (textos.nextNode()) {
      const nodo = textos.currentNode;
      const texto = nodo.textContent.trim();
      const padre = nodo.parentElement;
      if (!texto || padre.closest("script,style,[data-decorativo]") || !padre.checkVisibility()) continue;
      const muestra = texto.length > 40 ? `${texto.slice(0, 40)}…` : texto;
      const familia = getComputedStyle(padre).fontFamily.split(",")[0].replace(/["']/g, "").trim();
      if (!genericas.test(familia) && !cargadas.has(familia))
        avisos.add(`${nombre}: la fuente «${familia}» no está cargada en «${muestra}»`);
      const rango = document.createRange();
      rango.selectNodeContents(nodo);
      const r = rango.getBoundingClientRect();
      if (r.left < caja.left - 1 || r.right > caja.right + 1 || r.top < caja.top - 1 || r.bottom > caja.bottom + 1)
        avisos.add(`${nombre}: el texto se sale del lienzo: «${muestra}»`);
    }
    return { nombre, ancho: caja.width, alto: caja.height,
      impresion: getComputedStyle(lienzo).getPropertyValue("--impresion").trim() === "1" };
  });
  return { lienzos, avisos: [...avisos] };
});
if (!lienzos.length) errores.push("No hay ningún elemento .canvas");
const repetidos = lienzos.map((l) => l.nombre).filter((n, i, todos) => todos.indexOf(n) !== i);
if (repetidos.length) errores.push(`Nombres repetidos en data-name: ${[...new Set(repetidos)].join(", ")}`);

if (!errores.length) {
  for (const [i, l] of lienzos.entries()) {
    const archivo = join(salida, `${l.nombre}.png`);
    // Las medidas en mm no caen en píxeles exactos: así el borde no muestra el gris de la mesa
    await pagina.evaluate((n) => { document.body.style.background = getComputedStyle(document.querySelectorAll(".canvas")[n]).backgroundColor; }, i);
    await pagina.locator(".canvas").nth(i).screenshot({ path: archivo, omitBackground: values.transparente });
    console.log(relative(RAIZ, archivo));
  }
  if (values.pdf || lienzos.some((l) => l.impresion)) {
    // Una página por lienzo, cada una con su medida
    await pagina.addStyleTag({ content: `@media print{body{display:block!important;padding:0!important;background:none!important}
      .canvas{break-after:page;break-inside:avoid}.canvas:last-of-type{break-after:auto}}
      ${lienzos.map((l, i) => `@page p${i}{size:${l.ancho}px ${l.alto}px;margin:0}`).join("")}` });
    await pagina.evaluate(() => document.querySelectorAll(".canvas").forEach((l, i) => { l.style.page = `p${i}`; }));
    const archivo = join(salida, "pieza.pdf");
    await pagina.pdf({ path: archivo, preferCSSPageSize: true, printBackground: true });
    console.log(relative(RAIZ, archivo));
  }
}
await navegador.close();
for (const a of avisos) console.warn(`Aviso: ${a}`);
if (errores.length) salir([...new Set(errores)].map((e) => `Error: ${e}`).join("\n"));
