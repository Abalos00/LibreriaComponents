"use client";

import { TestimonialCard } from "@/registry/components/TestimonialCard/component";

export function TestimonialCardDemo() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <TestimonialCard
        quote="El registro nos ayudo a mantener consistencia sin friccion."
        name="Andrea Pizarro"
        role="Product Designer"
        company="Estudio Nube"
        tags={["diseno", "consistencia"]}
      />
      <TestimonialCard
        quote="Cada componente ya tiene la documentacion clara y lista para usar."
        name="Julian Morales"
        role="Frontend Lead"
        company="NovaLabs"
        tags={["frontend", "velocidad"]}
      />
    </div>
  );
}
