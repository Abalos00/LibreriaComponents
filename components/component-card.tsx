"use client";

import Link from "next/link";
import { ArrowUpRight, Copy } from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { copyToClipboard } from "@/lib/clipboard";
import { RegistryMeta } from "@/registry/types";

type ComponentCardProps = {
  meta: RegistryMeta;
  snippet?: string;
};

export function ComponentCard({ meta, snippet }: ComponentCardProps) {
  const handleCopy = async () => {
    if (!snippet) return;
    const success = await copyToClipboard(snippet);
    toast.success(success ? "Snippet copiado" : "No se pudo copiar");
  };

  return (
    <div className="group relative surface-panel surface-panel-hover flex flex-col self-start p-5">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">
          {meta.category}
        </p>
        <h3 className="mt-2 text-lg font-semibold">{meta.name}</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          {meta.description}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {meta.tags.map((tag) => (
          <Badge key={tag} variant="secondary">
            {tag}
          </Badge>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2 md:hidden">
        <Button asChild size="sm">
          <Link href={`/components/${meta.slug}`}>Ver detalle</Link>
        </Button>
        {snippet ? (
          <Button size="sm" variant="outline" onClick={handleCopy}>
            <Copy className="h-4 w-4" />
            Copiar
          </Button>
        ) : null}
      </div>

      <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground md:hidden">
        <ArrowUpRight className="h-3 w-3" />
        <span>Abre el detalle para ver la vista previa y el código.</span>
      </div>

      <div className="mt-0 hidden max-h-0 flex-wrap items-center gap-2 overflow-hidden opacity-0 transition-all duration-200 motion-reduce:transition-none md:flex md:group-hover:mt-5 md:group-hover:max-h-24 md:group-hover:opacity-100 md:group-focus-within:mt-5 md:group-focus-within:max-h-24 md:group-focus-within:opacity-100">
        <Button asChild size="sm">
          <Link href={`/components/${meta.slug}`}>Ver detalle</Link>
        </Button>
        {snippet ? (
          <Button size="sm" variant="outline" onClick={handleCopy}>
            <Copy className="h-4 w-4" />
            Copiar
          </Button>
        ) : null}
      </div>
    </div>
  );
}
