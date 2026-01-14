import { RegistryMeta } from "@/registry/types";

export const compositeFormMeta: RegistryMeta = {
  name: "Formulario compuesto",
  slug: "composite-form",
  description: "Formulario completo con validacion, select y checkbox.",
  category: "Formularios",
  tags: ["formulario", "validacion", "ux", "accesibilidad"],
  dependencies: [
    "@/components/ui/input",
    "@/components/ui/select",
    "@/components/ui/checkbox",
    "@/components/ui/textarea",
    "@/components/ui/button",
    "lucide-react"
  ],
  usage: "Usalo como base para onboarding, solicitudes o registros."
};
