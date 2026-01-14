import { RegistryMeta } from "@/registry/types";

export const stepsTimelineMeta: RegistryMeta = {
  name: "Pasos guiados",
  slug: "steps-timeline",
  description: "Lista de pasos numerados con contexto breve.",
  category: "Contenido",
  tags: ["pasos", "guía", "onboarding"],
  dependencies: ["@/components/ui/card"],
  usage: "Úsalo para explicar procesos, onboarding o flujos simples."
};
