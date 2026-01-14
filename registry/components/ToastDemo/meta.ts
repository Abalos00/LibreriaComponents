import { RegistryMeta } from "@/registry/types";

export const toastDemoMeta: RegistryMeta = {
  name: "Toast de estado",
  slug: "toast-demo",
  description: "Dispara un toast con sonner para respuesta inmediata.",
  category: "Respuesta",
  tags: ["aviso", "retroalimentación", "notificación"],
  dependencies: ["sonner", "@/components/ui/button"],
  usage: "Perfecto para confirmaciones o estados rápidos sin salir de la vista."
};
