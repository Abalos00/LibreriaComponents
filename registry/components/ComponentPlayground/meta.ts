import { RegistryMeta } from "@/registry/types";

export const componentPlaygroundMeta: RegistryMeta = {
  name: "Component playground",
  slug: "component-playground",
  description: "Bloque interactivo para probar props en vivo.",
  category: "Sistema",
  tags: ["playground", "props", "interaccion"],
  dependencies: [
    "@/components/ui/button",
    "@/components/ui/input",
    "@/components/ui/select",
    "@/components/ui/checkbox",
    "@/components/ui/badge",
    "lucide-react"
  ],
  usage: "Usalo para demos donde el usuario pueda ajustar variantes."
};
