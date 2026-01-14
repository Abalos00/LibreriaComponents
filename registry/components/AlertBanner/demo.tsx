"use client";

import { AlertBanner } from "@/registry/components/AlertBanner/component";

export function AlertBannerDemo() {
  return (
    <div className="space-y-3">
      <AlertBanner
        title="Plan actualizado"
        description="Tus limites de uso se renovaron hoy."
        variant="success"
      />
      <AlertBanner
        title="Accion requerida"
        description="Faltan datos por completar para publicar el componente."
        variant="warning"
      />
    </div>
  );
}
