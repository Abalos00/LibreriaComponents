import { RegistryMeta } from "@/registry/types";

export const fancyButtonMeta: RegistryMeta = {
  name: "Botón elegante",
  slug: "fancy-button",
  description: "Botón de acción con variantes y estado de carga integrado.",
  category: "Acciones",
  tags: ["botón", "acción", "estado"],
  dependencies: ["@/components/ui/button", "lucide-react"],
  usage: "Úsalo cuando necesitas una llamada a la acción clara con respuesta de progreso.",
  featured: true
};
