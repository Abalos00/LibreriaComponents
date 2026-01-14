import { RegistryMeta } from "@/registry/types";

export const featureCardMeta: RegistryMeta = {
  name: "Tarjeta de características",
  slug: "feature-card",
  description: "Tarjeta para destacar beneficios con etiquetas e iconos.",
  category: "Marketing",
  tags: ["tarjeta", "marketing", "diseño"],
  dependencies: ["@/components/ui/card", "@/components/ui/badge"],
  usage: "Ideal para listas de beneficios, landings y secciones destacadas.",
  featured: true
};
