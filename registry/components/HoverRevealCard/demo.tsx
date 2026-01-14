"use client";

import { HoverRevealCard } from "@/registry/components/HoverRevealCard/component";

export function HoverRevealCardDemo() {
  return (
    <HoverRevealCard
      title="Card con capas"
      description="Una tarjeta que revela acciones al hover."
      detail="Incluye informacion extra sin romper la jerarquia visual."
      tags={["hover", "interaccion", "tarjetas"]}
    />
  );
}
