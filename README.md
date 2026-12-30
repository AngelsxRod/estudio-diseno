# Estudio de diseño

Proyecto para crear piezas gráficas de cualquier marca: redes, impresos, presentaciones, logos y video. Cada marca vive en su carpeta con su identidad, y todas comparten las mismas herramientas. Funciona con cualquier agente de IA que lea archivos y ejecute comandos: Claude Code, Codex, OpenCode y otros.

## Instalación

Necesitas Node 22 o superior, Google Chrome y, para video, FFmpeg (`brew install ffmpeg`).

```sh
npm install
npm run entorno
```

Las skills ya vienen en el repositorio; no hay que instalar plugins.

## Agentes

Abre el tuyo en esta carpeta: `claude`, `codex`, `opencode` u otro.

| Agente | Instrucciones | Skills |
| --- | --- | --- |
| Codex, OpenCode | `AGENTS.md` | `.agents/skills` |
| Claude Code | `CLAUDE.md`, que importa `AGENTS.md` | `.claude/skills`, enlaces a `.agents/skills` |
| Otros | `AGENTS.md`; si no lo cargan solos, pídeles que lo lean | `.agents/skills` |

La calidad depende también del modelo. Usa uno que pueda ver imágenes: sin eso no puede revisar sus propios diseños. Si el agente trabaja con permisos restringidos, tendrá que pedirte autorización para abrir Chrome y usar internet.

## Uso

Pídelo con tus palabras:

- «Registra esta marca: https://ejemplo.com»
- «Este es el logo de una cafetería y su menú en PDF, arma la marca»
- «Haz un carrusel de 5 láminas para Café Luna sobre su nuevo horario»
- «Diseña la tarjeta de presentación y expórtala para imprenta»

Los archivos finales quedan en `marcas/<marca>/piezas/<pieza>/salida/`. Esa carpeta y las capturas de webs no se suben al repositorio porque se regeneran.

Los comandos están en [AGENTS.md](AGENTS.md) y los formatos en [base/lienzo.css](base/lienzo.css).

## Skills de terceros

Copiadas sin cambios, con licencia Apache 2.0. El commit de cada una está en `skills-lock.json`. Las licencias están junto a cada skill o en `.agents/licencias`.

| Origen | Skills |
| --- | --- |
| [anthropics/skills](https://github.com/anthropics/skills) | `canvas-design`, `algorithmic-art`, `frontend-design` |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `impeccable` |
| [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | `hyperframes*`, `media-use`, `general-video`, `motion-graphics` |

Figma, Canva y Adobe se pueden conectar aparte con una cuenta en cada servicio, desde la configuración de tu agente.
