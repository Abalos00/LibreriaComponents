import { FeatureCard } from "@/registry/components/FeatureCard/component";
import { Sparkles, Workflow, Zap } from "lucide-react";

const features = [
  {
    title: "Combinable",
    description: "Se integra con primitivas existentes y mantiene consistencia.",
    tags: ["ui", "diseño"],
    icon: <Sparkles className="h-5 w-5" />
  },
  {
    title: "Bien documentado",
    description: "Uso, dependencias y snippets en un solo lugar.",
    tags: ["docs", "registro"],
    icon: <Workflow className="h-5 w-5" />
  },
  {
    title: "Entrega veloz",
    description: "Construye páginas rápido con bloques listos.",
    tags: ["ritmo", "equipos"],
    icon: <Zap className="h-5 w-5" />
  }
];

export function FeatureCardDemo() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {features.map((feature) => (
        <FeatureCard key={feature.title} {...feature} />
      ))}
    </div>
  );
}
