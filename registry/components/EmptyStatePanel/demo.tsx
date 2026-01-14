"use client";

import { Sparkles } from "lucide-react";
import { EmptyStatePanel } from "@/registry/components/EmptyStatePanel/component";

export function EmptyStatePanelDemo() {
  return (
    <div className="max-w-md">
      <EmptyStatePanel
        title="No hay coincidencias"
        description="Prueba con otro término o limpia los filtros para ver más."
        primaryLabel="Reiniciar filtros"
        secondaryLabel="Ver catálogo"
        icon={<Sparkles className="h-5 w-5" />}
      />
    </div>
  );
}
