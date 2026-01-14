import { RegistryMeta } from "@/registry/types";

export const profileSummaryMeta: RegistryMeta = {
  name: "Resumen de perfil",
  slug: "profile-summary",
  description: "Tarjeta compacta para mostrar datos clave del usuario.",
  category: "Perfil",
  tags: ["perfil", "usuario", "estado"],
  dependencies: ["@/components/ui/card", "@/components/ui/badge"],
  usage: "Usalo en dashboards, paneles de usuario o directorios internos."
};
