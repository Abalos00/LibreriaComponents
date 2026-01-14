import Link from "next/link";
import {
  ArrowUpRight,
  CornerDownRight,
  FileText,
  Folder,
  FolderTree,
  Layers,
  Wrench
} from "lucide-react";

import { Button } from "@/components/ui/button";

const principios = [
  {
    title: "Define tu mapa de componentes",
    description:
      "Empieza por listar las piezas clave de tu interfaz: botones, cards, formularios y navegación. Ese mapa evita que dupliques esfuerzos.",
    icon: Layers
  },
  {
    title: "Nombra con intención",
    description:
      "Usa nombres claros y consistentes. Un mismo patrón debe llamarse igual en todo el proyecto.",
    icon: Wrench
  },
  {
    title: "Agrupa por dominio",
    description:
      "Separa componentes genéricos de los específicos del negocio. Esto facilita el mantenimiento y la reutilización.",
    icon: FolderTree
  }
];

const estructuras = [
  {
    title: "Proyectos pequeños",
    text: "src/components (UI base) + src/sections (bloques de página)."
  },
  {
    title: "Apps en crecimiento",
    text: "src/ui (primitivas) + src/features/<feature>/components."
  },
  {
    title: "Equipos grandes",
    text: "packages/ui (design system) + apps/web + apps/admin con historias compartidas."
  }
];

const practicas = [
  "Documenta cada componente con un ejemplo real.",
  "Define variantes antes de agregar nuevas props.",
  "Mantén accesibilidad desde el primer commit.",
  "Crea un playground para validar estados críticos.",
  "Mide reutilización: evita componentes de un solo uso."
];

const estructurasVisuales = [
  {
    title: "Next.js (App Router)",
    description: "Estructura moderna para apps con rutas y layouts.",
    items: [
      { label: "app/", type: "folder", depth: 0 },
      { label: "(shell)/", type: "folder", depth: 1 },
      { label: "page.tsx", type: "file", depth: 2 },
      { label: "layout.tsx", type: "file", depth: 2 },
      { label: "components/", type: "folder", depth: 0 },
      { label: "lib/", type: "folder", depth: 0 },
      { label: "public/", type: "folder", depth: 0 }
    ]
  },
  {
    title: "React + Vite",
    description: "Ideal para proyectos rápidos o SPAs.",
    items: [
      { label: "src/", type: "folder", depth: 0 },
      { label: "components/", type: "folder", depth: 1 },
      { label: "pages/", type: "folder", depth: 1 },
      { label: "hooks/", type: "folder", depth: 1 },
      { label: "services/", type: "folder", depth: 1 },
      { label: "styles/", type: "folder", depth: 1 },
      { label: "App.tsx", type: "file", depth: 1 }
    ]
  },
  {
    title: "Landing / Marketing",
    description: "Páginas estáticas con secciones claras.",
    items: [
      { label: "src/", type: "folder", depth: 0 },
      { label: "sections/", type: "folder", depth: 1 },
      { label: "components/", type: "folder", depth: 1 },
      { label: "assets/", type: "folder", depth: 1 },
      { label: "styles/", type: "folder", depth: 1 },
      { label: "pages/", type: "folder", depth: 1 }
    ]
  }
];

const depthStyles = ["pl-0", "pl-4", "pl-8", "pl-12"];

export default function GuiaPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-10">
      <header className="space-y-3">
        <p className="section-label">Guía</p>
        <h1 className="text-3xl font-semibold tracking-tight">Buenas prácticas</h1>
        <p className="text-sm text-muted-foreground">
          Ideas y recomendaciones para estudiantes, freelancers o quienes recién
          empiezan a construir sistemas de componentes.
        </p>
      </header>

      <section className="grid gap-6 md:grid-cols-3">
        {principios.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="surface-panel surface-panel-hover p-6">
              <div className="flex items-start gap-3">
                <Icon className="mt-1 h-5 w-5 text-primary" />
                <div>
                  <h2 className="text-lg font-semibold">{item.title}</h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      <section className="surface-panel space-y-4 p-6">
        <h2 className="text-lg font-semibold">Estructuras recomendadas</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {estructuras.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-dashed border-border/70 p-4"
            >
              <p className="text-sm font-semibold">{item.title}</p>
              <p className="mt-2 text-sm text-muted-foreground">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <CornerDownRight className="h-5 w-5 text-primary" />
          <h2 className="text-lg font-semibold">Estructuras visuales</h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {estructurasVisuales.map((item) => (
            <div
              key={item.title}
              className="surface-panel surface-panel-hover flex h-full flex-col p-5"
            >
              <h3 className="text-base font-semibold">{item.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                {item.items.map((node) => {
                  const Icon = node.type === "folder" ? Folder : FileText;
                  return (
                    <li
                      key={`${item.title}-${node.label}`}
                      className={`flex items-center gap-2 ${depthStyles[node.depth]}`}
                    >
                      <Icon className="h-4 w-4 text-primary" />
                      <span className="font-medium text-foreground">{node.label}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="surface-panel space-y-4 p-6">
        <h2 className="text-lg font-semibold">Checklist rápido</h2>
        <ul className="grid gap-3 text-sm text-muted-foreground md:grid-cols-2">
          {practicas.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span className="mt-1 h-2 w-2 rounded-full bg-primary" />
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="surface-panel space-y-4 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold">Siguiente paso</h2>
            <p className="text-sm text-muted-foreground">
              Explora el catálogo y revisa ejemplos reales con código listo.
            </p>
          </div>
          <Button asChild>
            <Link href="/catalog">
              Ir al catálogo
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
