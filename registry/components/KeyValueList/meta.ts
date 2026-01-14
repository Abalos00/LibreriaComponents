import { RegistryMeta } from "@/registry/types";

export const keyValueListMeta: RegistryMeta = {
  name: "Lista de detalles",
  slug: "key-value-list",
  description: "Lista de pares clave-valor para resumir informacion.",
  category: "Contenido",
  tags: ["lista", "detalle", "datos"],
  dependencies: ["@/components/ui/card"],
  usage: "Usalo para mostrar metadatos o informacion resumida."
};
