# SPEC 01 — MVP visual de Arcade Vault

> **Estado:** Implementado
> **Depende de:** ninguna
> **Fecha:** 2026-12-01
> **Objetivo:** Portar las cinco pantallas de `references/templates/` a Next.js con el diseño visual de Arcade Vault, sin lógica de juego.

---

## Contexto

Los templates son prototipos en React + Babel en navegador. El proyecto es Next.js 16 (App Router). Esta spec porta el aspecto y la navegación, no el comportamiento de los juegos.

**Mapa de archivos.** Los nombres de `references/templates/` no coinciden con su contenido. Se confía en el contenido:

| Archivo | Contiene realmente |
| --- | --- |
| `app.jsx` | Biblioteca: `GameCard`, `Library` |
| `auth.jsx` | Enrutador raíz `App` (no es la pantalla de login) |
| `data.jsx` | Salón de la Fama: `HallOfFame` |
| `detalle.jsx` | Barra de navegación: `Nav` |
| `styles.css` | Pantalla de jugador: `GamePlayer` |
| `biblioteca.jsx` | Tema CSS completo (950 líneas, incluye estilos de detalle y auth) |
| `nav.jsx` | HTML de la página principal |
| `Arcade Vault.html` | Datos mock: `GAMES`, `CATS`, `PLAYERS`, `seededScores` |

Los templates no se renombran ni se borran. Quedan como referencia.

**Estado actual del repo (ya hecho antes de esta spec).**

- `app/globals.css` ya contiene el tema completo de `biblioteca.jsx` (variables, fondo, nav, tarjetas, detalle, jugador, modal, auth, salón). No hay modo claro. Las variables `--pixel` y `--mono` apuntan a las fuentes de `next/font`.
- `app/layout.tsx` ya carga Press Start 2P, Courier Prime y JetBrains Mono, y renderiza `av-bg` y `av-noise`.
- `app/page.tsx` sigue siendo el placeholder de create-next-app.
- No existen Nav, pie de página, datos, rutas ni componentes.

**Dónde están los diseños.** Los templates tienen JSX de Biblioteca, Nav, Jugador y Salón. No tienen JSX de Detalle ni de Inicio de sesión. De esas dos pantallas solo existe el CSS (`.av-detail`, `.detail-*`, `.stat-strip`, `.leaderboard`, `.lb-row`, `.av-auth-wrap`, `.auth-*`, `.field`, `.social`). Su estructura se deduce de ese CSS.

---

## Scope

**In:**

- Cinco pantallas: Biblioteca, Detalle de juego, Jugador (solo visual), Inicio de sesión (solo visual), Salón de la Fama.
- Barra de navegación superior con enlace activo según la ruta, y menú móvil.
- Pie de página con el texto y la versión de los templates (`v2.6.0`).
- Datos mock de `Arcade Vault.html` movidos a un módulo TypeScript.
- Navegación entre pantallas por rutas de Next.js.
- Búsqueda por nombre y filtro por categoría en Biblioteca.
- Efecto tilt al pasar el ratón sobre las tarjetas.
- Pestañas por juego en Salón de la Fama.
- Botones de Jugador que cambian el estado visual: PAUSA/REANUDAR muestra el overlay, FIN abre el modal, JUGAR DE NUEVO cierra el modal y deja la vista como al entrar.

**Out of scope (for future specs):**

- Cualquier juego: bucle, física, entrada de teclado, colisiones, puntuación, vidas o niveles.
- Puntuación que sube sola en la pantalla de jugador (los templates la generan con `setInterval`).
- Inicio de sesión real, registro, sesiones y el estado de usuario en la barra (`user.name ▾`, "Cuenta").
- Bloque "TU MEJOR MARCA" del Salón de la Fama (depende de usuario).
- Campo de iniciales y botón GUARDAR PUNTUACIÓN del modal de fin de juego (depende de guardar).
- Guardar puntuaciones (`av_scores`) o recordar usuario (`av_user`) en `localStorage`.
- Backend, API o base de datos.
- Traducción a otros idiomas.
- Tests automáticos: el proyecto no tiene framework de tests.
- Actualizar `CLAUDE.md`. Está desfasado (ver Risks), pero tocarlo no es parte de esta spec.

---

## Data model

No se introducen estructuras de datos nuevas que persistan. Los datos son estáticos y viven en código.

```ts
// Tipos mínimos. Nombres y campos tomados de Arcade Vault.html.
type Game = {
  id: string;        // "bloque-buster"
  title: string;     // "BLOQUE BUSTER"
  short: string;
  long: string;
  cat: "ARCADE" | "PUZZLE" | "SHOOTER" | "VERSUS";
  cover: string;     // clase CSS de portada, p. ej. "cover-bricks"
  color: "cyan" | "magenta" | "yellow" | "green";
  best: number;      // mejor puntuación mostrada
  plays: string;     // "12.4K"
};

type ScoreRow = { rank: number; name: string; score: number; date: string };
```

Convenciones:

- `GAMES`: 8 juegos (ids y datos exactos de `Arcade Vault.html`).
- `CATS`: `["TODOS", "ARCADE", "PUZZLE", "SHOOTER", "VERSUS"]`.
- `PLAYERS` y `seededScores(seed, count)` se portan sin cambios. Dan resultados deterministas, sin `Math.random`.
- Ruta de juego desconocido: 404 con `notFound()`.
- Módulo de datos: `app/lib/games.ts`. El alias `@/*` apunta a la raíz del repo, así que se importa como `@/app/lib/games`.

---

## Implementation plan

1. **Limpiar la base.** Reemplazar el placeholder de `app/page.tsx` por un `<main>` mínimo. No tocar `app/globals.css` ni las fuentes de `app/layout.tsx`: ya están. Verificar: `npm run dev` arranca y `/` muestra el fondo con cuadrícula, sin contenido de create-next-app.
2. **Datos.** Crear `app/lib/games.ts` con tipos, `GAMES`, `CATS`, `PLAYERS` y `seededScores`, copiados de `Arcade Vault.html`. Verificar: `npm run build` compila sin errores de tipos.
3. **Marco de la app.** Crear `app/components/Nav.tsx` (componente cliente, copia de `Nav` en `detalle.jsx`) con enlaces `Biblioteca` y `Salón de la Fama`, contador de créditos, botón `Iniciar Sesión` (enlace a `/auth`) y menú móvil. Usar `usePathname` para el enlace activo: `/juego/...` marca Biblioteca. En `app/layout.tsx`, dentro de `#root`, añadir `<Nav />`, `<main className="av-main">{children}</main>` y el pie. Verificar: los enlaces cambian de ruta y el menú móvil abre y cierra.
4. **Biblioteca.** `app/page.tsx` renderiza `app/components/Library.tsx` (cliente): hero, buscador, chips, `GameCard` y estado vacío. Verificar: buscar "caida" deja solo CAÍDA; el chip `VERSUS` deja solo DUELO PIXEL; sin coincidencias aparece "NO HAY RESULTADOS".
5. **Detalle.** `app/juego/[id]/page.tsx`. Con `cacheComponents` activo, definir `generateStaticParams` con los ids de `GAMES` y llamar a `notFound()` si el id no existe. Estructura: columna izquierda con `.detail-cover`; columna derecha con título, `.detail-tags`, descripción larga, `.stat-strip` (mejor puntuación, partidas, categoría), `.detail-actions` (JUGAR y VOLVER) y `.leaderboard` con 5 filas de `seededScores`. Verificar: `/juego/caida` muestra CAÍDA y `/juego/no-existe` muestra 404.
6. **Jugador.** `app/juego/[id]/jugar/page.tsx` con la misma regla de `generateStaticParams` y `notFound()`. Componente cliente con HUD (Jugador, Puntuación, Vidas, Nivel), marco CRT con arena estática, PAUSA/REANUDAR, FIN y SALIR. Valores fijos: jugador `INVITADO`, puntuación `0`, vidas `3`, nivel `01`. Modal de fin con puntuación final, JUGAR DE NUEVO y VOLVER AL VAULT. Sin temporizador. Verificar: PAUSA muestra "EN PAUSA"; FIN abre el modal "FIN DEL JUEGO" con 0.
7. **Inicio de sesión.** `app/auth/page.tsx` (cliente): `.auth-card` con marca y título, pestañas `INICIAR SESIÓN` / `REGISTRARSE`, campos (`.field`), botón principal, divisor y dos botones `.social`. Los formularios no envían nada. Verificar: la pestaña activa cambia los campos mostrados y pulsar el botón no lanza ninguna petición de red.
8. **Salón de la Fama.** `app/salon/page.tsx` (cliente): cabecera, pestañas por juego, podio 01/02/03, tabla de 12 filas con `seededScores`, botón VOLVER A LA BIBLIOTECA. Verificar: cambiar de pestaña cambia la tabla y el resultado es el mismo en cada recarga.
9. **Comprobación final.** Ejecutar `npm run lint` y `npm run build`. Revisar las cinco pantallas a 390 px y a 1280 px sin scroll horizontal.

---

## Acceptance criteria

- [ ] `npm run build` termina sin errores.
- [ ] `npm run lint` termina sin errores.
- [ ] Existen las rutas `/`, `/juego/[id]`, `/juego/[id]/jugar`, `/auth` y `/salon`.
- [ ] `/` no muestra contenido de create-next-app.
- [ ] `/juego/no-existe` y `/juego/no-existe/jugar` devuelven 404.
- [ ] La barra de navegación aparece en todas las rutas.
- [ ] En `/juego/caida`, el enlace Biblioteca de la barra está activo.
- [ ] En Biblioteca, escribir "caida" muestra solo CAÍDA.
- [ ] En Biblioteca, el chip VERSUS muestra solo DUELO PIXEL.
- [ ] En Biblioteca, una búsqueda sin coincidencias muestra "NO HAY RESULTADOS".
- [ ] Al pasar el ratón sobre una tarjeta cambia su `transform`.
- [ ] Pulsar una tarjeta o su botón JUGAR lleva a `/juego/[id]`.
- [ ] En Detalle, el botón JUGAR lleva a `/juego/[id]/jugar`.
- [ ] En Detalle se ve el título, la descripción larga, tres estadísticas y 5 filas de ranking.
- [ ] En Jugador, PAUSA muestra el texto "EN PAUSA" y REANUDAR lo oculta.
- [ ] En Jugador, la puntuación se mantiene en `0` tras 5 segundos.
- [ ] En Jugador, FIN abre el modal "FIN DEL JUEGO".
- [ ] En el modal de fin, JUGAR DE NUEVO lo cierra y VOLVER AL VAULT lleva a `/`.
- [ ] En Inicio de sesión, cambiar de pestaña cambia el formulario mostrado.
- [ ] En Salón de la Fama, cambiar de pestaña cambia la tabla.
- [ ] La tabla del Salón es idéntica entre dos recargas de la página.
- [ ] El código nuevo no llama a `localStorage` ni a `sessionStorage`.
- [ ] A 390 px de ancho no hay scroll horizontal en ninguna pantalla.
- [ ] El texto de la interfaz dice "Arcade Vault", no "Arcade Bot".

---

## Decisions

- **Yes:** Next.js App Router en lugar de Babel en navegador. El proyecto ya es Next.js y los templates no son producción.
- **No:** Mantener el enrutado por hash (`#{...}`). Las rutas de Next son enlazables y funcionan con el botón atrás.
- **Yes:** Reutilizar el `globals.css` y el `layout.tsx` que ya existen (commit `estilos`). Repetir ese trabajo no aporta nada.
- **Yes:** Fuentes de `next/font/google`, ya configuradas. Evita el parpadeo y el bloqueo de render que da la carga por CSS.
- **Yes:** Tema solo oscuro. Los templates no tienen modo claro y `globals.css` ya no lo tiene.
- **Yes:** Confiar en el contenido de los archivos y no en sus nombres. No se renombran ni se borran los templates.
- **Yes:** Nombre de producto "Arcade Vault". El mensaje inicial decía "Arcade Bot"; el CLAUDE.md, el README y los templates dicen "Arcade Vault".
- **Yes:** Solo visual, con navegación, filtros, pestañas y hover. Sin lógica de juego. Opción elegida por el usuario.
- **No:** Puntuación que sube sola en Jugador. Es lógica de juego.
- **No:** Persistencia en `localStorage`. Guardar puntuación y recordar usuario pasan a otra spec.
- **No:** Campo de iniciales y botón GUARDAR PUNTUACIÓN en el modal. Mostrarlos sin guardar nada engañaría al usuario. Vuelven con la spec de persistencia.
- **No:** Bloque "TU MEJOR MARCA" en el Salón. Necesita usuario.
- **Yes:** Inicio de sesión con formulario visual, sin envío. Evita inventar una API.
- **Yes:** Estado vacío de Biblioteca (está en el template) y 404 de juego desconocido (comportamiento mínimo de una ruta dinámica).
- **Yes:** Datos mock sin cambios, para que la vista sea la de los templates.
- **Yes:** Pantallas con estado como componentes cliente (Biblioteca, Jugador, Inicio de sesión, Salón, Nav). Páginas y datos en servidor.
- **Yes:** `generateStaticParams` en las rutas de juego. Con `cacheComponents`, acceder a `params` sin ello obliga a usar `Suspense` o falla el build.
- **Yes:** Detalle con ranking de 5 filas y tres estadísticas (mejor puntuación, partidas, categoría). Es una deducción del CSS, no un diseño confirmado.

---

## Risks

| Risk | Mitigation |
| --- | --- |
| Faltan los diseños de Detalle e Inicio de sesión. Solo hay CSS. Las etiquetas de la tira de estadísticas, el número de filas del ranking y los botones sociales (GOOGLE / GITHUB) son suposiciones. | Antes de los pasos 5 y 7, el usuario confirma el contenido o aporta una captura. Si no hay diseño, se usan las clases CSS tal cual y se documentan las suposiciones en el commit. |
| Next 16 tiene `cacheComponents` y `partialPrefetching`. Rutas dinámicas sin `generateStaticParams` o con datos sin `Suspense` rompen el build. | Consultar `node_modules/next/dist/docs/` antes de cada API, según `AGENTS.md`. Verificar con `npm run build` que `/juego/[id]` se prerrenderiza. |
| `app/globals.css` importa `tailwindcss`, cuyo preflight reinicia estilos de botones, encabezados y listas. El CSS del tema se escribió sin preflight. | En cada pantalla comparar con el template. Corregir con reglas en `globals.css`, no con clases de Tailwind. |
| El efecto tilt usa `getBoundingClientRect` en cada movimiento. Puede tirar FPS en móvil. | Activarlo solo con `@media (hover: hover)`. |
| `CLAUDE.md` está desfasado: dice que las fuentes son Geist y que el modo oscuro va por `prefers-color-scheme`, y que no hay otro trabajo hecho. Un agente que lo lea puede deshacer el tema. | Actualizarlo en un cambio aparte. Esta spec manda sobre `CLAUDE.md` en esos puntos. |
| `CLAUDE.md` exige usar `/frontend-design` en cualquier interfaz. Aquí el diseño ya viene dado por los templates. | Usar el skill solo para las dos pantallas sin diseño (Detalle e Inicio de sesión) y para huecos del port. No rediseñar lo que ya está en los templates. |

---

## What is **not** in this spec

- Cualquier juego o su lógica.
- Inicio de sesión real, registro o sesión de usuario.
- Persistencia en `localStorage` o en servidor.
- Backend y API.
- Tests automáticos.
- Actualizar `CLAUDE.md`.

Cada una de estas cosas, si entra, va en su propia spec.
