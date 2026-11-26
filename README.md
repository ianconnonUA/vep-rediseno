# VEP · Rediseño — entire project

This project’s pages, files, and uploads as this browser tab had them at export.
Anything left out is listed below.

## Flujo completo en una sola vista

- `index.html` — **Vista interactiva completa lista para mostrar** (funciona abriéndola directo en el navegador o con servidor local; incluye el teléfono `390×844` con todo el recorrido continuo y panel opcional de saltos rápidos que se oculta con `H`).
- `FlujoCompleto.dc.html` — Artboard unificado (`390×844`) integrado también en `canvas.json`.
- `vep-app.js` — Estado y lógica interactiva compartida de todo el flujo.

## Contents

- `Compartir.dc.html`
- `Concedida.dc.html`
- `Cuando.dc.html`
- `Inicio.dc.html`
- `InicioCargando.dc.html`
- `InicioError.dc.html`
- `InicioFecha.dc.html`
- `InicioSinRacha.dc.html`
- `Main.dc.html`
- `Meta.dc.html`
- `MetaRacha.dc.html`
- `ObraDetalle.dc.html`
- `Ofrenda.dc.html`
- `OtroDia.dc.html`
- `Palabra.dc.html`
- `Pregunta.dc.html`
- `QueEs.dc.html`
- `QueHacer.dc.html`
- `Recordatorio.dc.html`
- `Registro.dc.html`
- `Vencida.dc.html`
- `canvas.json` — the canvas: its pages, where each artboard sits, its notes and shapes
- `_runtime/` — what runs the pages in a browser; not part of the design

## Viewing

To view a page, start a local web server in this folder (for example `python3 -m http.server`), then open an artboard’s `.dc.html` file through it. Opening the file directly may not work, because some browsers block its scripts.

## Left out of this export

The export never includes hidden files (files whose names start with a dot) or
files the editor keeps for its own use.
