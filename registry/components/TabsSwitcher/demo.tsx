"use client";

import { TabsSwitcher } from "@/registry/components/TabsSwitcher/component";

const items = [
  {
    value: "resumen",
    label: "Resumen",
    content: "Vista rapida de las metricas clave."
  },
  {
    value: "actividad",
    label: "Actividad",
    content: "Ultimos cambios y acciones del equipo."
  },
  {
    value: "equipo",
    label: "Equipo",
    content: "Miembros y permisos asignados."
  }
];

export function TabsSwitcherDemo() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Variante tabs
        </p>
        <TabsSwitcher items={items} variant="tabs" />
      </div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Variante segmentada
        </p>
        <TabsSwitcher items={items} variant="segmented" />
      </div>
    </div>
  );
}
