"use client";

import { ProfileSummary } from "@/registry/components/ProfileSummary/component";

export function ProfileSummaryDemo() {
  return (
    <ProfileSummary
      name="Camila Soto"
      role="Frontend Developer"
      status="Disponible"
      stats={[
        { label: "Proyectos", value: "12" },
        { label: "Componentes", value: "48" },
        { label: "Clientes", value: "7" }
      ]}
    />
  );
}
