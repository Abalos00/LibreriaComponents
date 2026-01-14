import { RegistryMeta } from "@/registry/types";

export const testimonialCardMeta: RegistryMeta = {
  name: "Testimonio destacado",
  slug: "testimonial-card",
  description: "Tarjeta de testimonio con autor, rol y etiquetas.",
  category: "Marketing",
  tags: ["testimonio", "social", "confianza"],
  dependencies: ["@/components/ui/card", "@/components/ui/badge"],
  usage: "Úsala en landings, casos de éxito o páginas de producto."
};
