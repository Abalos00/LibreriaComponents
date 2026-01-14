import { CatalogView } from "@/components/catalog-view";

import { Suspense } from "react";

export default function CatalogPage({
  searchParams
}: {
  searchParams?: { q?: string };
}) {
  const initialQuery = typeof searchParams?.q === "string" ? searchParams.q : "";

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <p className="section-label">Catálogo</p>
        <h1 className="text-3xl font-semibold tracking-tight">Explora el registro</h1>
        <p className="text-sm text-muted-foreground">
          Filtra por categoría, etiqueta o búsqueda rápida para encontrar el bloque exacto.
        </p>
      </header>
      <Suspense fallback={null}>
        <CatalogView initialQuery={initialQuery} />
      </Suspense>
    </div>
  );
}
