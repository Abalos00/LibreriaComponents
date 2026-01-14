import { RegistryMeta } from "@/registry/types";

export const tooltipAdvancedMeta: RegistryMeta = {
  name: "Tooltip avanzado",
  slug: "tooltip-advanced",
  description: "Tooltip con delay, contenido rico y foco accesible.",
  category: "Ayuda",
  tags: ["tooltip", "ayuda", "accesibilidad", "animacion"],
  dependencies: ["@/components/ui/tooltip", "@/components/ui/button", "lucide-react"],
  usage: "Usalo para microayuda o definiciones sin saturar la UI."
};
