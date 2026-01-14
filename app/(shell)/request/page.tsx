import { RequestResources } from "@/components/request-resources";

export default function RequestPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <p className="section-label">Solicitudes</p>
        <h1 className="text-3xl font-semibold tracking-tight">
          Alternativas para tu stack
        </h1>
        <p className="text-sm text-muted-foreground">
          Si no encuentras lo que buscas en WillyDev Components, explora otras
          bibliotecas y colecciones filtradas por tecnología.
        </p>
      </header>

      <RequestResources />
    </div>
  );
}
