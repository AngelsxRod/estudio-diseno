# Tilinte

<img src="docs/portada.png" alt="Tilinte: una cuerda naranja cruza la imagen, une las dos letras t y la letra l la empuja hacia arriba. Estudio abierto para diseñar con IA. Tú jalas la cuerda.">

**Estudio de diseño gratuito y abierto.** Diseña con inteligencia artificial: flyers, afiches, redes, tarjetas, presentaciones, logos, rebranding y video. Tú explicas lo que necesitas y opinas; la IA propone ideas, las dibuja y te entrega los archivos.

**No necesitas saber programar.**

*Tilinte* se dice en Centroamérica de lo que está tenso, como una cuerda bien estirada.

<p>
  <img src="docs/flyer.png" height="380" alt="Flyer con la palabra RUIDO en letras enormes que vibran; la O es un ojo amarillo">
  <img src="docs/post.png" height="380" alt="Publicación con la frase ¿No suena? en las mismas letras">
</p>
<p>
  <img src="docs/rebranding-1.png" width="420" alt="Antes y después del logo Zanate">
  <img src="docs/rebranding-2.png" width="420" alt="El sistema visual aplicado en varios colores">
</p>

*Zanate es una marca ficticia, hecha con este estudio como ejemplo.*

## Instalar

Se hace una sola vez. Necesitas internet; no pide contraseñas ni cambia tu computadora: todo queda dentro de la carpeta.

**1. Descarga el estudio.** Arriba en esta página, botón verde **Code** → **Download ZIP**. Descomprímelo y pon la carpeta donde quieras conservarla, por ejemplo en Documentos.

**2. Instálalo:**

<details open>
<summary><b>Windows</b></summary>

1. Abre la carpeta y haz doble clic en **Instalar en Windows**.
2. Si Windows muestra un aviso azul, elige **Más información** → **Ejecutar de todas formas**.

</details>

<details open>
<summary><b>Mac</b></summary>

1. Abre la aplicación **Terminal** (búscala con la lupa de arriba a la derecha).
2. Escribe `sh` y un espacio.
3. Arrastra el archivo **instalar.sh** desde la carpeta hasta la ventana de Terminal y presiona **Enter**.

</details>

<details>
<summary><b>Linux</b></summary>

Abre una terminal en la carpeta y ejecuta `sh instalar.sh`.

</details>

**3. Elige tu IA.** El instalador te lo pregunta y la instala por ti:

| IA | Qué necesitas |
| --- | --- |
| Claude Code | Una cuenta de Claude con acceso a Claude Code |
| Codex | Una cuenta de ChatGPT con acceso a Codex |
| OpenCode | Nada para empezar: ofrece modelos gratis por tiempo limitado |

Elige un modelo que pueda ver imágenes: así revisa sus propios diseños.

Cuando veas **¡Listo!**, terminaste.

## Diseñar

Abre **Abrir Tilinte**, dentro de la carpeta. En Linux está en el menú de aplicaciones. La primera vez, tu IA te pedirá iniciar sesión y permiso para trabajar en la carpeta. Después, escribe lo que quieres, como se lo dirías a un colega:

> Registra esta marca: https://ejemplo.com

> Haz un flyer para la feria del libro usado, el sábado 14 a las 10 en el parque central. Quiero algo muy raro, nada de libros abiertos.

> Este es el logo de mi cliente. Se ve viejo, pero la gente lo reconoce. Propón un rebranding.

> Dame tres ideas opuestas para el afiche antes de diseñarlo.

> No me lo diseñes: dame indicaciones para hacerlo yo en Illustrator.

Para usar tus logos, fotos o un manual en PDF, arrastra el archivo a la ventana y explica qué es.

### Para que salga mejor

- **Cuenta el problema, no la solución.** «Nadie sabe que abrimos de noche» da mejores ideas que «un flyer azul».
- **Pide riesgo del 1 al 5.** El 1 es sobrio y el 5, radical.
- **Critica con detalle.** «El título compite con la foto» sirve más que «no me gusta».
- **Pide variantes de la idea**, no solo de color.

### Dónde quedan tus diseños

En `marcas` → tu marca → `piezas` → la pieza → `salida`. Hay PNG para pantalla, PDF para imprenta y MP4 para video.

El PDF trae 3 mm de sangrado, sale en RGB y sin marcas de corte. Pide a tu imprenta que lo convierta a CMYK y te muestre una prueba de color.

### Haz respaldos

> [!IMPORTANT]
> Tus marcas y diseños están **solo en tu computadora**. No se suben a GitHub, para que nadie vea el trabajo de tus clientes. Si la computadora falla o borras la carpeta, se pierden.

Pídele a tu IA:

> Haz un respaldo de mis marcas

Crea un ZIP con la fecha en la carpeta **Respaldos del estudio**, dentro de tu carpeta personal. Copia ese ZIP a la nube o a un disco externo, o pide que lo guarde ahí directamente: «haz el respaldo en mi carpeta de Google Drive».

Para recuperarlo, descomprime el ZIP y pon las carpetas de tus marcas dentro de `marcas`.

## Preguntas

**Algo falló.** Vuelve a ejecutar el instalador: repara lo que falte. Si sigue igual, copia el mensaje y pégaselo a tu IA.

**Moví la carpeta y no abre.** Ejecuta otra vez el instalador.

**Quiero cambiar de IA.** Borra la carpeta `.herramientas/agente` y ejecuta el instalador. Es una carpeta oculta: en Mac se muestra con Cmd + Shift + punto.

**¿Cómo actualizo?** Descarga el ZIP de nuevo, haz un respaldo, copia tus carpetas de `marcas` a la nueva y ejecuta el instalador.

**¿Cómo lo desinstalo?** Haz un respaldo y borra la carpeta.

## Para quien programa

Con Node 22 o superior: `npm install` y `npm run entorno`. Funciona con cualquier agente que lea `AGENTS.md` y `.agents/skills`; los enlaces de `.claude/skills` son para Claude Code. Los comandos están en [AGENTS.md](AGENTS.md), los formatos en [base/lienzo.css](base/lienzo.css) y las pruebas se ejecutan con `npm test`.

El método de las skills [`direccion-de-arte`](.agents/skills/direccion-de-arte/SKILL.md) y [`rebranding`](.agents/skills/rebranding/SKILL.md) cita sus [fuentes](.agents/skills/direccion-de-arte/references/fuentes.md) y [casos](.agents/skills/rebranding/references/casos.md).

Skills de terceros, copiadas sin cambios y con licencia Apache 2.0: `canvas-design`, `algorithmic-art` y `frontend-design` de [anthropics/skills](https://github.com/anthropics/skills); `impeccable` de [pbakaus/impeccable](https://github.com/pbakaus/impeccable); `hyperframes*`, `media-use`, `general-video` y `motion-graphics` de [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes). Sus versiones están en `skills-lock.json` y sus licencias, junto a cada skill o en `.agents/licencias`.
