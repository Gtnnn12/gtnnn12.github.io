# Gtnn — Portfolio digital

Portfolio personal de Gtnn. Diseño y desarrollo de productos digitales independientes, con Vertex como proyecto destacado.

## Rutas

- `/` — Portada, proyecto destacado, perfil, herramientas y contacto.
- `/vertex` — Presentación del proyecto en desarrollo.
- `/plugins` — Página de transición, conservada para que los enlaces antiguos no fallen.

## Stack

TanStack Start, TanStack Router, React, TypeScript, Tailwind CSS y Vite.

## Desarrollo local

```sh
bun install --frozen-lockfile
bun run dev
```

## Build estático (GitHub Pages)

```sh
bun run build:static
```

La salida se genera en `dist/client`. El workflow `.github/workflows/deploy-pages.yml` despliega el sitio al hacer push a `main`. El diseño no depende de fuentes ni imágenes de terceros.
