import { RegistryMeta } from "@/registry/types";

export const modalDialogMeta: RegistryMeta = {
  name: "Modal centrado",
  slug: "modal-dialog",
  description: "Modal con cabecera estructurada y acciones claras.",
  category: "Respuesta",
  tags: ["modal", "superposición", "retroalimentación"],
  dependencies: ["@/components/ui/dialog", "@/components/ui/button"],
  usage: "Úsalo para confirmaciones, tareas puntuales y formularios breves.",
  featured: true
};
