"use client";

import { TooltipAdvanced } from "@/registry/components/TooltipAdvanced/component";

export function TooltipAdvancedDemo() {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-border/70 bg-card/60 p-4">
      <div>
        <p className="text-sm font-semibold">Hint avanzado</p>
        <p className="text-sm text-muted-foreground">
          Pasa el cursor o enfoca el icono.
        </p>
      </div>
      <TooltipAdvanced
        label="Mas informacion"
        content="Los tooltips deben ser accesibles y con contenido claro."
        linkLabel="Ver guia"
        linkHref="/docs"
      />
    </div>
  );
}
