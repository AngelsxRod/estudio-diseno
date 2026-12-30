import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, test } from "node:test";
import { pathToFileURL } from "node:url";
import { strFromU8, unzipSync } from "fflate";
import sharp from "sharp";
import { RAIZ, formatos, slug } from "../scripts/comun.js";
import { contraste } from "../scripts/contraste.js";
import { paleta } from "../scripts/paleta.js";

const tmp = mkdtempSync(join(tmpdir(), "estudio-test-"));
after(() => rmSync(tmp, { recursive: true, force: true }));
const exportar = (nombre, cuerpo, ...opciones) => {
  const html = join(tmp, `${nombre}.html`);
  writeFileSync(html, `<!DOCTYPE html><meta charset="utf-8"><link rel="stylesheet" href="${pathToFileURL(join(RAIZ, "base/lienzo.css"))}">${cuerpo}`);
  return spawnSync("node", [join(RAIZ, "scripts/exportar.js"), html, ...opciones], { encoding: "utf8" });
};

test("slug quita tildes y símbolos", () => assert.equal(slug("Café & Té «Ñandú»"), "cafe-te-nandu"));

test("contraste", () => {
  assert.equal(contraste("#fff", "#000000"), 21);
  assert.equal(contraste("#2f55ff", "#ffffff").toFixed(1), "5.4");
});

test("formatos se leen de lienzo.css", () => {
  assert.deepEqual(formatos().find((f) => f.nombre === "story"), { nombre: "story", ancho: "1080px", alto: "1920px" });
  assert.ok(formatos().some((f) => f.nombre === "carta" && f.ancho === "215.9mm"));
});

test("paleta ordena por superficie e ignora lo transparente", async () => {
  const imagen = join(tmp, "p.png");
  await sharp({ create: { width: 100, height: 100, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([
      { input: { create: { width: 100, height: 60, channels: 4, background: "#ff0000" } }, top: 0, left: 0 },
      { input: { create: { width: 100, height: 20, channels: 4, background: "#0000ff" } }, top: 60, left: 0 },
    ]).png().toFile(imagen);
  assert.deepEqual(await paleta(imagen), [{ hex: "#ff0000", porcentaje: 75 }, { hex: "#0000ff", porcentaje: 25 }]);
});

test("exporta a la medida exacta y con escala", async () => {
  const r = exportar("ok", '<section class="canvas" data-formato="enlace" data-name="uno" style="font-family:serif">Hola</section>', "--escala", "2");
  assert.equal(r.status, 0, r.stderr);
  assert.equal(r.stderr, "");
  const { width, height } = await sharp(join(tmp, "salida/uno.png")).metadata();
  assert.deepEqual([width, height], [2400, 1260]);
});

test("los impresos salen también en PDF", () => {
  const r = exportar("impreso", '<section class="canvas" data-formato="tarjeta" data-name="frente"></section><section class="canvas" data-formato="tarjeta" data-name="reverso"></section>');
  assert.equal(r.status, 0, r.stderr);
  assert.ok(existsSync(join(tmp, "salida/pieza.pdf")));
});

test("avisa de fuentes sin cargar y texto fuera del lienzo", () => {
  const r = exportar("avisos", '<section class="canvas" data-formato="post" data-name="a"><p style="font-family:NoExiste">Uno</p><p style="font-family:serif;position:absolute;left:1060px">Demasiado largo</p></section>');
  assert.match(r.stderr, /«NoExiste» no está cargada/);
  assert.match(r.stderr, /se sale del lienzo: «Demasiado largo»/);
});

test("las técnicas dibujan y leen los píxeles", async () => {
  const r = exportar("tecnicas", `<section class="canvas" data-formato="post" data-name="t" style="background:#fff"><canvas id="c" style="width:1080px;height:1080px"></canvas></section>
    <script src="${pathToFileURL(join(RAIZ, "base/tecnicas.js"))}"></script><script>
    const l = Tecnicas.lienzo(c), d = Tecnicas.densidad(l.w, l.h, (x) => x.fillRect(300, 300, 480, 480));
    Tecnicas.semitono(l, d); Tecnicas.lineas(l, d); Tecnicas.contornos(l, d); Tecnicas.desgastar(l);
    Tecnicas.repartir(l, d, (x, y, r) => l.ctx.fillRect(x, y, r, r)); c.style.clipPath = Tecnicas.rasgar(1080, 1080);
    </script>`);
  assert.equal(r.status, 0, r.stderr);
  const { channels } = await sharp(join(tmp, "salida/t.png")).stats();
  assert.ok(channels[0].mean > 100 && channels[0].mean < 250, `media ${channels[0].mean}`);
});

test("video a MP4", () => {
  const html = join(tmp, "video.html");
  writeFileSync(html, `<!DOCTYPE html><section class="canvas" style="width:320px;height:180px;background:red"></section><script>const DURATION = 0.4; function render(t) {}</script>`);
  const r = spawnSync("node", [join(RAIZ, "scripts/video.js"), html], { encoding: "utf8" });
  assert.equal(r.status, 0, r.stderr);
  assert.ok(existsSync(join(tmp, "salida/pieza.mp4")));
});

test("trazar y probar un logo", () => {
  const logo = join(RAIZ, "marcas/ejemplo-zanate/logos/prueba-test.svg");
  try {
    const r = spawnSync("node", [join(RAIZ, "scripts/trazar.js"), "ejemplo-zanate", "Familjen Grotesk", "700", "Ñu", "--salida", "logos/prueba-test.svg"], { encoding: "utf8" });
    assert.equal(r.status, 0, r.stderr);
    assert.equal(readFileSync(logo, "utf8").match(/<path/g).length, 2);
    const p = spawnSync("node", [join(RAIZ, "scripts/probar-logo.js"), logo], { encoding: "utf8" });
    assert.equal(p.status, 0, p.stderr);
  } finally {
    rmSync(logo, { force: true });
    rmSync(logo.replace(".svg", "-pruebas.png"), { force: true });
  }
});

test("falla si falta una imagen", () => {
  const r = exportar("rota", '<section class="canvas" data-formato="post"><img src="no-existe.png"></section>');
  assert.equal(r.status, 1);
  assert.match(r.stderr, /no-existe\.png/);
});

test("cada skill está completa y enlazada para Claude Code", () => {
  const origen = join(RAIZ, ".agents/skills");
  const enlaces = join(RAIZ, ".claude/skills");
  assert.deepEqual(readdirSync(enlaces).sort(), readdirSync(origen).sort());
  for (const s of readdirSync(origen)) {
    assert.match(readFileSync(join(origen, s, "SKILL.md"), "utf8"), new RegExp(`^name: ["']?${s}["']?$`, "m"));
    assert.equal(realpathSync(join(enlaces, s)), realpathSync(join(origen, s)));
  }
});

test("las marcas no se suben, salvo la plantilla, el ejemplo y la del proyecto", { skip: !existsSync(join(RAIZ, ".git")) }, () => {
  const ignora = (ruta) => spawnSync("git", ["check-ignore", "-q", "--no-index", ruta], { cwd: RAIZ }).status === 0;
  assert.ok(ignora("marcas/un-cliente/MARCA.md"));
  assert.ok(!ignora("marcas/_plantilla/MARCA.md"));
  assert.ok(!ignora("marcas/ejemplo-zanate/MARCA.md"));
  assert.ok(!ignora("marcas/tilinte/MARCA.md"));
});

test("el respaldo guarda las marcas completas", () => {
  const marca = join(RAIZ, "marcas/zz-prueba-respaldo");
  const destino = join(tmp, "respaldos");
  mkdirSync(join(marca, "piezas/año/salida"), { recursive: true });
  try {
    writeFileSync(join(marca, "MARCA.md"), "Ñandú");
    writeFileSync(join(marca, "piezas/año/salida/final.png"), Buffer.from([1, 2, 3]));
    const r = spawnSync("node", [join(RAIZ, "scripts/respaldo.js"), destino], { encoding: "utf8" });
    assert.equal(r.status, 0, r.stderr);
    const [zip] = readdirSync(destino);
    const contenido = unzipSync(readFileSync(join(destino, zip)));
    assert.equal(strFromU8(contenido["zz-prueba-respaldo/MARCA.md"]), "Ñandú");
    assert.deepEqual([...contenido["zz-prueba-respaldo/piezas/año/salida/final.png"]], [1, 2, 3]);
    assert.ok(!Object.keys(contenido).some((n) => /^(_plantilla|ejemplo-zanate)/.test(n)));
  } finally {
    rmSync(marca, { recursive: true, force: true });
  }
});
