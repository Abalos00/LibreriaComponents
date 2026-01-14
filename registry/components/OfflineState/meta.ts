import { RegistryMeta } from "@/registry/types";

export const offlineStateMeta: RegistryMeta = {
  name: "Estado sin conexion",
  slug: "offline-state",
  description: "Panel claro para fallas de red con accion de reintento.",
  category: "Estado",
  tags: ["error", "red", "estado"],
  dependencies: ["@/components/ui/button", "lucide-react"],
  usage: "Usalo cuando la app detecta desconexion o timeout."
};
