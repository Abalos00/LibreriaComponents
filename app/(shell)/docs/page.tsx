import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function DocsPage() {
  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <p className="section-label">Documentación</p>
        <h1 className="text-3xl font-semibold tracking-tight">Guía rápida</h1>
        <p className="text-sm text-muted-foreground">
          Instalación, estructura y convenciones de WillyDev Components.
        </p>
      </header>

      <section className="surface-panel space-y-4 p-6">
        <h2 className="text-lg font-semibold">Instalación</h2>
        <pre className="rounded-xl border border-border/70 bg-muted/40 p-4 text-sm">
          <code>npm install</code>
        </pre>
        <pre className="rounded-xl border border-border/70 bg-muted/40 p-4 text-sm">
          <code>npm run dev</code>
        </pre>
      </section>

      <section className="surface-panel space-y-4 p-6">
        <h2 className="text-lg font-semibold">Cómo se organiza el registro</h2>
        <p className="text-sm text-muted-foreground">
          Cada componente vive en <strong>/registry/components</strong> con un
          archivo para el componente, su demo, snippet y metadata. Regístralo en
          <strong> /registry/index.ts</strong> y expón su metadata en
          <strong> /registry/meta.ts</strong>.
        </p>
        <div className="grid gap-3 text-sm text-muted-foreground md:grid-cols-2">
          <div className="rounded-xl border border-dashed border-border/70 p-4">
            <p className="font-semibold text-foreground">component.tsx</p>
            <p>Exporta el componente principal.</p>
          </div>
          <div className="rounded-xl border border-dashed border-border/70 p-4">
            <p className="font-semibold text-foreground">demo.tsx</p>
            <p>Vista previa interactiva en el detalle.</p>
          </div>
          <div className="rounded-xl border border-dashed border-border/70 p-4">
            <p className="font-semibold text-foreground">snippet.ts</p>
            <p>Cadena lista para copiar.</p>
          </div>
          <div className="rounded-xl border border-dashed border-border/70 p-4">
            <p className="font-semibold text-foreground">meta.ts</p>
            <p>Nombre, tags, categoría y uso.</p>
          </div>
        </div>
      </section>

      <section className="surface-panel space-y-4 p-6">
        <h2 className="text-lg font-semibold">¿Necesitas algo nuevo?</h2>
        <p className="text-sm text-muted-foreground">
          Envía una solicitud y el equipo la prioriza en la próxima versión.
        </p>
        <Button asChild>
          <Link href="/request">Solicitar componente</Link>
        </Button>
      </section>
    </div>
  );
}
