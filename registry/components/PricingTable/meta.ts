import { RegistryMeta } from "@/registry/types";

export const pricingTableMeta: RegistryMeta = {
  name: "Tabla de precios",
  slug: "pricing-table",
  description: "Comparativa de planes con énfasis en el plan principal.",
  category: "Marketing",
  tags: ["precios", "marketing", "comparativa"],
  dependencies: ["@/components/ui/card", "@/components/ui/button", "@/components/ui/badge"],
  usage: "Úsala para planes SaaS, upgrades y comparativas de precios.",
  featured: true
};
