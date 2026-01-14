import { RegistryMeta } from "@/registry/types";

export const contextMenuMeta: RegistryMeta = {
  name: "Menu contextual",
  slug: "context-menu",
  description: "Menu de acciones secundarias con estados y separadores.",
  category: "Acciones",
  tags: ["menu", "acciones", "navegacion"],
  dependencies: [
    "@/components/ui/dropdown-menu",
    "@/components/ui/button",
    "lucide-react"
  ],
  usage: "Usalo en cards, tablas o perfiles para acciones secundarias."
};
