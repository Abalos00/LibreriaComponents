"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SearchInput } from "@/components/search-input";
import { TagFilter } from "@/components/tag-filter";

const stacks = ["Astro", "React", "Next.js", "Tailwind", "shadcn/ui"];

type Resource = {
  name: string;
  description: string;
  href: string;
  stacks: string[];
  type: string;
};

const resources: Resource[] = [
  {
    name: "shadcn/ui",
    description: "Componentes modernos con estilos personalizables y accesibles.",
    href: "https://ui.shadcn.com/docs/components",
    stacks: ["React", "Next.js", "Tailwind", "shadcn/ui"],
    type: "Biblioteca"
  },
  {
    name: "Radix Primitives",
    description: "Primitivas accesibles para construir UI compleja.",
    href: "https://www.radix-ui.com/primitives",
    stacks: ["React"],
    type: "Primitivas"
  },
  {
    name: "Headless UI",
    description: "Componentes accesibles sin estilos, listos para Tailwind.",
    href: "https://headlessui.com/",
    stacks: ["React", "Tailwind"],
    type: "Headless"
  },
  {
    name: "Tailwind Components",
    description: "Colección comunitaria de UI en Tailwind.",
    href: "https://tailwindcomponents.com/",
    stacks: ["Tailwind"],
    type: "Marketplace"
  },
  {
    name: "Flowbite",
    description: "Componentes Tailwind listos para producción.",
    href: "https://flowbite.com/docs/components/",
    stacks: ["Tailwind", "React"],
    type: "Biblioteca"
  },
  {
    name: "Astro Themes",
    description: "Plantillas y componentes para proyectos Astro.",
    href: "https://astro.build/themes/",
    stacks: ["Astro"],
    type: "Plantillas"
  },
  {
    name: "Vercel Templates",
    description: "Ejemplos listos para Next.js con diseño y layout.",
    href: "https://vercel.com/templates",
    stacks: ["Next.js"],
    type: "Plantillas"
  },
  {
    name: "NextUI",
    description: "Sistema de diseño moderno para React.",
    href: "https://nextui.org/",
    stacks: ["React"],
    type: "Biblioteca"
  }
];

export function RequestResources() {
  const [activeStacks, setActiveStacks] = useState<string[]>([]);
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const normalized = search.trim().toLowerCase();
    return resources.filter((resource) => {
      const matchesStack =
        activeStacks.length === 0 ||
        resource.stacks.some((stack) => activeStacks.includes(stack));
      const matchesQuery = !normalized
        ? true
        : resource.name.toLowerCase().includes(normalized) ||
          resource.description.toLowerCase().includes(normalized);
      return matchesStack && matchesQuery;
    });
  }, [activeStacks, search]);

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <div className="space-y-4">
          <div className="surface-panel p-4">
            <p className="section-label">Buscar</p>
            <div className="mt-3">
            <SearchInput
              value={search}
              onChange={setSearch}
              placeholder="Buscar recursos"
              ariaLabel="Buscar recursos"
            />
            </div>
          </div>
          <div className="surface-panel space-y-3 p-4">
            <p className="section-label">Stack tecnológico</p>
            <TagFilter
              tags={stacks}
              active={activeStacks}
              onToggle={(stack) =>
                setActiveStacks((prev) =>
                  prev.includes(stack)
                    ? prev.filter((item) => item !== stack)
                    : [...prev, stack]
                )
              }
              onClear={() => setActiveStacks([])}
            />
          </div>
        </div>

        <div className="space-y-4">
          {filtered.length === 0 ? (
            <div className="surface-panel p-10 text-center text-sm text-muted-foreground">
              No encontramos recursos con esos filtros. Prueba otra tecnología.
            </div>
          ) : null}

          <div className="grid gap-6 md:grid-cols-2">
            {filtered.map((resource) => (
              <div key={resource.name} className="surface-panel surface-panel-hover p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">
                      {resource.type}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold">{resource.name}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {resource.description}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {resource.stacks.map((stack) => (
                    <Badge key={stack} variant="secondary">
                      {stack}
                    </Badge>
                  ))}
                </div>
                <div className="mt-5">
                  <Button asChild size="sm">
                    <Link href={resource.href} target="_blank" rel="noreferrer">
                      Ir al recurso
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
