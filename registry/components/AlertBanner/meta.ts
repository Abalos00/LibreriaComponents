import { RegistryMeta } from "@/registry/types";

export const alertBannerMeta: RegistryMeta = {
  name: "Banner de alerta",
  slug: "alert-banner",
  description: "Aviso compacto con variantes de estado.",
  category: "Respuesta",
  tags: ["alerta", "aviso", "estado"],
  dependencies: ["lucide-react"],
  usage: "Usalo para mensajes de estado, renovaciones o alertas suaves."
};
