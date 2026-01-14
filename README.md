# WillyDev Components

Catálogo de componentes reutilizables con vistas previas, snippets copiable y documentación. Construido con Next.js App Router, TypeScript, Tailwind y shadcn/ui.

## Inicio rápido

```bash
npm install
npm run dev
```

Abre http://localhost:3000

## Estructura del proyecto

- app/ - Rutas, layout y handler del API.
- components/ - UI del sitio y primitives de shadcn/ui.
- registry/ - WillyDev Components (demo, snippet y metadata).
- lib/ - Helpers (search, tags, clipboard, shiki).

## Tema visual

**Tema elegido:** Taller / Estudio.

Inspiración en materiales cálidos y herramientas de trabajo: paneles con textura sutil, etiquetas claras y una grilla suave como fondo.

**Paleta (HSL):**

- Fondo: `--background: 36 33% 95%`
- Texto: `--foreground: 24 18% 18%`
- Card: `--card: 36 33% 98%`
- Borde: `--border: 30 12% 80%`
- Primario (signature): `--primary: 18 71% 51%`
- Secundario: `--accent: 182 45% 35%`
- Muted: `--muted: 36 20% 90%`
- Ring: `--ring: 18 71% 51%`
- Destructivo: `--destructive: 0 74% 50%`

**Reglas de diseño:**
- Base de spacing en múltiplos de 8px.
- Jerarquía tipográfica con títulos fuertes y tracking leve.
- Chips con borde y hover suave.
- Elevaciones sutiles en hover y transiciones de 150-250ms.

## Añadir un componente al registro

1) Crea una carpeta en `registry/components/<ComponentName>/` con:
   - `component.tsx`
   - `demo.tsx`
   - `snippet.ts`
   - `meta.ts`
2) Agrega la metadata en `registry/meta.ts`.
3) Registra demo + snippet en `registry/index.ts`.

## Endpoint de solicitudes

`POST /api/request-component`

Valida input y devuelve `{ ok: true, id: string }`. Las solicitudes se registran en stdout.

## shadcn/ui

Este proyecto ya incluye configuración y componentes base de shadcn/ui.

Si quieres agregar más componentes:

```bash
npx shadcn-ui@latest init
npx shadcn-ui@latest add dropdown-menu
```

La configuración vive en `components.json` y `tailwind.config.ts`.

## Deploy en Vercel

1) Sube el repo a GitHub.
2) Importa el proyecto en Vercel.
3) Usa la configuración por defecto de Next.js.

No requiere base de datos.
