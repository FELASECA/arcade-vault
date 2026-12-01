# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Comandos

- `npm run dev` — servidor de desarrollo (Next.js 16 + Turbopack)
- `npm run build` — build de producción
- `npm run start` — sirve el build
- `npm run lint` — ESLint (flat config en `eslint.config.mjs`)
- No hay framework de tests configurado. No hay script de test que ejecutar.

## Stack y configuración

- Next.js 16.4 (App Router), React 19, TypeScript strict, Tailwind CSS 4 vía `@tailwindcss/turbopack`.
- `next.config.ts` activa flags experimentales (`cacheComponents`, `partialPrefetching`, `experimental.agentFeedback`). Tenerlos en cuenta al tocar fetch, caché o prefetch.
- Alias `@/*` apunta a la raíz del repo.
- Fuentes Geist / Geist Mono se cargan en `app/layout.tsx`; colores en `app/globals.css` con variables CSS y modo oscuro por `prefers-color-scheme`.

## Skills
-Siempre usa el /frontend-design cuando quieras hacer interfaz de usuario

## Antes de escribir código Next.js

`AGENTS.md` avisa de que esta versión de Next tiene cambios que rompen con lo que se conoce de versiones anteriores. Consultar `node_modules/next/dist/docs/` antes de usar cualquier API o convención de routing.

## Estado del proyecto

- Es un scaffold de `create-next-app` con una página placeholder (`app/page.tsx`). No hay lógica de juego todavía.
- El README describe el producto: "Arcade Vault", plataforma para jugar online y competir por puntos.
- El README y `AGENTS.md` mencionan un flujo spec-driven con `/spec` y `/spec-impl`. Esas carpetas no existen aún en el repo.
