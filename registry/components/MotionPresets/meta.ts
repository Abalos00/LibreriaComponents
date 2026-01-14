import { RegistryMeta } from "@/registry/types";

export const motionPresetsMeta: RegistryMeta = {
  name: "Motion presets",
  slug: "motion-presets",
  description: "Coleccion de presets para entradas y stagger.",
  category: "Sistema",
  tags: ["animacion", "stagger", "utilidades"],
  dependencies: ["@/components/ui/button"],
  usage: "Usalos para unificar el motion en secciones clave."
};
