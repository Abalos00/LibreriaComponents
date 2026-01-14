import { RegistryMeta } from "@/registry/types";

export const emptyStatePanelMeta: RegistryMeta = {
  name: "Estado vacío",
  slug: "empty-state-panel",
  description: "Panel centrado para estados sin resultados o datos.",
  category: "Respuesta",
  tags: ["vacío", "estado", "mensaje"],
  dependencies: ["@/components/ui/card", "@/components/ui/button", "lucide-react"],
  usage: "Úsalo cuando el usuario necesita una guía clara al no encontrar datos."
};
