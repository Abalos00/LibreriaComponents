import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { notFound } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { ComponentDetailTabs } from "@/components/component-detail-tabs";
import { highlightCode } from "@/lib/shiki";
import { registry } from "@/registry";

export default async function ComponentDetailPage({
  params
}: {
  params: { slug: string };
}) {
  const item = registry.find((entry) => entry.slug === params.slug);

  if (!item) {
    notFound();
  }

  const codeHtml = await highlightCode(item.snippet, "tsx");
  const Demo = item.demo;

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-2 text-xs text-muted-foreground"
      >
        <Link href="/catalog" className="transition hover:text-foreground">
          Catálogo
        </Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-foreground">{item.name}</span>
      </nav>

      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-3xl font-semibold tracking-tight">{item.name}</h1>
          <div className="flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <Badge key={tag} variant="secondary">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
        <p className="text-sm text-muted-foreground">{item.description}</p>
      </header>

      <ComponentDetailTabs
        preview={<Demo />}
        code={item.snippet}
        codeHtml={codeHtml}
        usage={item.usage}
        dependencies={item.dependencies}
      />
    </div>
  );
}
