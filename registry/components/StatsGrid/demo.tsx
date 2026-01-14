"use client";

import { StatsGrid, type StatItem } from "@/registry/components/StatsGrid/component";

const items: StatItem[] = [
  { label: "Sesiones", value: "24.8k", change: "+12%", trend: "up" },
  { label: "Conversion", value: "4.2%", change: "-0.4%", trend: "down" },
  { label: "Ingresos", value: "$8.2k", change: "+6%", trend: "up" },
  { label: "Retencion", value: "62%", change: "+3%", trend: "up" }
];

export function StatsGridDemo() {
  return (
    <StatsGrid
      title="Pulso semanal"
      description="Metricas clave para seguir el rendimiento."
      items={items}
    />
  );
}
