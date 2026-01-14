"use client";

import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CodeBlockClient } from "@/components/code-block-client";

type ComponentDetailTabsProps = {
  preview: ReactNode;
  code: string;
  codeHtml: string;
  usage: string;
  dependencies: string[];
};

export function ComponentDetailTabs({
  preview,
  code,
  codeHtml,
  usage,
  dependencies
}: ComponentDetailTabsProps) {
  return (
    <Tabs defaultValue="preview">
      <TabsList>
        <TabsTrigger value="preview">Vista previa</TabsTrigger>
        <TabsTrigger value="code">Código</TabsTrigger>
        <TabsTrigger value="usage">Uso</TabsTrigger>
      </TabsList>
      <TabsContent value="preview">
        <div className="surface-panel p-6">{preview}</div>
      </TabsContent>
      <TabsContent value="code">
        <CodeBlockClient code={code} html={codeHtml} />
      </TabsContent>
      <TabsContent value="usage">
        <div className="surface-panel space-y-4 p-6">
          <p className="text-sm text-muted-foreground">{usage}</p>
          <div className="flex flex-wrap gap-2">
            {dependencies.map((dep) => (
              <Badge key={dep} variant="secondary">
                {dep}
              </Badge>
            ))}
          </div>
        </div>
      </TabsContent>
    </Tabs>
  );
}
