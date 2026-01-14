"use client";

import { useState } from "react";
import { FancyButton } from "@/registry/components/FancyButton/component";

export function FancyButtonDemo() {
  const [loading, setLoading] = useState(false);

  const handleClick = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 1200);
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <FancyButton onClick={handleClick} loading={loading}>
        {loading ? "Desplegando" : "Desplegar"}
      </FancyButton>
      <FancyButton variant="secondary">Secundario</FancyButton>
      <FancyButton variant="outline">Borde</FancyButton>
    </div>
  );
}
