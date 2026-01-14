"use client";

import { StepsTimeline } from "@/registry/components/StepsTimeline/component";

const steps = [
  {
    title: "Define el inventario",
    description: "Lista los componentes base y evita duplicar piezas."
  },
  {
    title: "Crea variantes útiles",
    description: "Prioriza estados reales antes de agregar props extra."
  },
  {
    title: "Documenta con ejemplos",
    description: "Incluye snippets y casos de uso clave."
  }
];

export function StepsTimelineDemo() {
  return <StepsTimeline title="Ruta rápida" steps={steps} />;
}
