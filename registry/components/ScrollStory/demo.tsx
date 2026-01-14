"use client";

import { ScrollStory } from "@/registry/components/ScrollStory/component";

const steps = [
  {
    title: "Define el inventario",
    description: "Lista los componentes clave y evita duplicarlos."
  },
  {
    title: "Alinea el lenguaje visual",
    description: "Asegura tokens, radios y tipografias consistentes."
  },
  {
    title: "Mide impacto",
    description: "Revisa que los bloques se reutilicen y evolucionen."
  }
];

export function ScrollStoryDemo() {
  return <ScrollStory title="Historia con scroll" steps={steps} />;
}
