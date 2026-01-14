import { RegistryMeta } from "@/registry/types";

export const autoSaveIndicatorMeta: RegistryMeta = {
  name: "Indicador de guardado",
  slug: "auto-save-indicator",
  description: "Estado de guardado automatico con feedback claro.",
  category: "Estado",
  tags: ["estado", "feedback", "productividad"],
  dependencies: ["lucide-react"],
  usage: "Usalo en formularios largos o editores con guardado automatico."
};
