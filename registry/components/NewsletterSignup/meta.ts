import { RegistryMeta } from "@/registry/types";

export const newsletterSignupMeta: RegistryMeta = {
  name: "Suscripcion al boletin",
  slug: "newsletter-signup",
  description: "Caja de registro por email con CTA clara.",
  category: "Marketing",
  tags: ["email", "formulario", "cta"],
  dependencies: ["@/components/ui/card", "@/components/ui/input", "@/components/ui/button"],
  usage: "Usalo para captar suscriptores con una propuesta clara."
};
