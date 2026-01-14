import { RegistryMeta } from "@/registry/types";

export const statsGridMeta: RegistryMeta = {
  name: "Metricas clave",
  slug: "stats-grid",
  description: "Grid de metricas con variaciones y contexto temporal.",
  category: "Dashboard",
  tags: ["metricas", "dashboard", "kpi"],
  dependencies: ["@/components/ui/card", "@/components/ui/badge"],
  usage: "Úsalo para resúmenes de rendimiento o paneles ejecutivos."
};
