import { RegistryMeta } from "@/registry/types";

export const magneticButtonMeta: RegistryMeta = {
  name: "Boton magnetico",
  slug: "magnetic-button",
  description: "Boton reactivo con micro movimiento al cursor.",
  category: "Interaccion",
  tags: ["interaccion", "microinteraccion", "cta"],
  dependencies: ["@/components/ui/button"],
  usage: "Usalo en CTAs principales con foco en calidad visual."
};
