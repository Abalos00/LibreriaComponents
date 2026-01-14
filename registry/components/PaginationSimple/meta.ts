import { RegistryMeta } from "@/registry/types";

export const paginationSimpleMeta: RegistryMeta = {
  name: "Paginacion simple",
  slug: "pagination-simple",
  description: "Control de paginado con acciones anterior/siguiente.",
  category: "Navegacion",
  tags: ["paginacion", "listado", "navegacion"],
  dependencies: ["@/components/ui/button", "lucide-react"],
  usage: "Usalo para listados que necesitan saltar entre paginas."
};
