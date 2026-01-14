import { PricingPlan, PricingTable } from "@/registry/components/PricingTable/component";

const plans: PricingPlan[] = [
  {
    name: "Inicio",
    description: "Para proyectos personales y pruebas rápidas.",
    price: "$19",
    cta: "Empezar gratis",
    features: ["2 proyectos", "Soporte comunitario", "Analítica básica"]
  },
  {
    name: "Pro",
    description: "Equipos que lanzan en producción.",
    price: "$49",
    cta: "Mejorar ahora",
    featured: true,
    features: ["Proyectos ilimitados", "Soporte prioritario", "Insights de uso"]
  },
  {
    name: "Empresa",
    description: "Soluciones a medida y onboarding.",
    price: "$199",
    cta: "Hablar con ventas",
    features: ["Éxito dedicado", "SLA", "Revisión de seguridad"]
  }
];

export function PricingTableDemo() {
  return <PricingTable plans={plans} />;
}
