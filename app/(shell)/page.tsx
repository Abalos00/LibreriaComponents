import Link from "next/link";
import { ArrowUpRight, Layers, Palette, Ruler } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ComponentCard } from "@/components/component-card";
import { registryMeta } from "@/registry/meta";

const destacados = registryMeta.filter((item) => item.featured).slice(0, 4);

const pasos = [
  {
    title: "Explora el catálogo",
    description: "Busca por etiquetas y revisa las vistas previas en vivo."
  },
  {
    title: "Copia el snippet",
    description: "Llévalo directo a tu base de código con un clic."
  },
  {
    title: "Configura dependencias",
    description: "Cada componente trae sus requisitos claros."
  }
];

export default function HomePage() {
  return (
    <div className="space-y-16">
      <section className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-6">
          <p className="section-label">WillyDev Components</p>
          <div className="space-y-4">
            <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
              Una biblioteca viva para equipos que diseñan con oficio.
            </h1>
            <p className="text-base text-muted-foreground md:text-lg">
              Componentes listos para producción con vista previa, código y contexto.
              Menos fricción, más consistencia.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/catalog">Ver catálogo</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/request">Solicitar componente</Link>
            </Button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="surface-panel p-4">
              <div className="flex items-start gap-3">
                <Layers className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm font-semibold">Previews reales</p>
                  <p className="text-xs text-muted-foreground">
                    Cada demo refleja el comportamiento final.
                  </p>
                </div>
              </div>
            </div>
            <div className="surface-panel p-4">
              <div className="flex items-start gap-3">
                <Ruler className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm font-semibold">Reglas consistentes</p>
                  <p className="text-xs text-muted-foreground">
                    Tokens y microcopy alineados al sistema.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="surface-panel surface-panel-hover p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                  Panorama
                </p>
                <p className="mt-2 text-2xl font-semibold">Registro activo</p>
              </div>
              <Palette className="h-6 w-6 text-primary" />
            </div>
            <div className="mt-4 grid gap-3 text-sm text-muted-foreground">
              <div className="flex items-center justify-between">
                <span>Componentes publicados</span>
                <span className="font-semibold text-foreground">6</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Última actualización</span>
                <span className="font-semibold text-foreground">Hoy</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Categorías activas</span>
                <span className="font-semibold text-foreground">4</span>
              </div>
            </div>
          </div>

          <div className="surface-panel surface-panel-hover p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                  Destacados
                </p>
                <p className="mt-2 text-lg font-semibold">Selección curada</p>
              </div>
              <ArrowUpRight className="h-5 w-5 text-primary" />
            </div>
            <div className="mt-4 space-y-3 text-sm">
              {destacados.map((item) => (
                <div key={item.slug} className="flex items-center justify-between">
                  <span className="font-medium text-foreground">{item.name}</span>
                  <span className="text-xs text-muted-foreground">{item.category}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="section-label">Catálogo</p>
            <h2 className="section-title">Componentes destacados</h2>
          </div>
          <Button asChild variant="ghost">
            <Link href="/catalog">Ver catálogo</Link>
          </Button>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {destacados.map((item) => (
            <ComponentCard key={item.slug} meta={item} />
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div>
          <p className="section-label">Flujo</p>
          <h2 className="section-title">Cómo usar el registro</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {pasos.map((paso, index) => (
            <div key={paso.title} className="surface-panel surface-panel-hover p-6">
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/15 text-sm font-semibold text-primary">
                  {index + 1}
                </span>
                <h3 className="text-lg font-semibold">{paso.title}</h3>
              </div>
              <p className="text-sm text-muted-foreground">{paso.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
