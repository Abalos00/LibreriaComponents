import { RegistryMeta } from "@/registry/types";

export const hoverRevealCardMeta: RegistryMeta = {
  name: "Hover reveal card",
  slug: "hover-reveal-card",
  description: "Tarjeta con capas, acciones y overlay en hover.",
  category: "Interaccion",
  tags: ["hover", "animacion", "interaccion", "tarjetas"],
  dependencies: ["@/components/ui/button", "@/components/ui/badge"],
  usage: "Usala para catalogos, pricing o bloques con acciones ocultas."
};
