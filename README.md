# Estudio de diseño

Proyecto de [Claude Code](https://code.claude.com) para crear piezas gráficas de cualquier marca: redes, impresos, presentaciones, logos y video. Cada marca vive en su carpeta con su identidad, y todas comparten las mismas herramientas.

## Instalación

Necesitas Node 22 o superior, Google Chrome, Claude Code y, para video, FFmpeg (`brew install ffmpeg`).

```sh
npm install
claude plugin marketplace add anthropics/skills
claude plugin marketplace add pbakaus/impeccable
claude plugin install example-skills@anthropic-agent-skills --scope project
claude plugin install impeccable@impeccable --scope project
claude plugin install hyperframes@claude-plugins-official --scope project
npm run entorno
```

## Uso

Abre `claude` en esta carpeta y pídelo con tus palabras:

- «Registra esta marca: https://ejemplo.com»
- «Este es el logo de una cafetería y su menú en PDF, arma la marca»
- «Haz un carrusel de 5 láminas para Café Luna sobre su nuevo horario»
- «Diseña la tarjeta de presentación y expórtala para imprenta»

Los archivos finales quedan en `marcas/<marca>/piezas/<pieza>/salida/`. Esa carpeta y las capturas de webs no se suben al repositorio porque se regeneran.

Los comandos están en [CLAUDE.md](CLAUDE.md) y los formatos en [base/lienzo.css](base/lienzo.css).

## Plugins opcionales

Necesitan una cuenta en cada servicio, así que no vienen activados. Para sumar uno: `claude plugin install <plugin>@claude-plugins-official --scope project`.

| Plugin | Cuándo sirve |
| --- | --- |
| `figma` | La marca o las piezas están en Figma |
| `canva` | El cliente necesita editar en Canva |
| `adobe-for-creativity` | Quitar fondos, retocar fotos y vectorizar |
