"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { copyToClipboard } from "@/lib/clipboard";

type CodeBlockClientProps = {
  code: string;
  html: string;
};

export function CodeBlockClient({ code, html }: CodeBlockClientProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const success = await copyToClipboard(code);
    setCopied(success);
    toast.success(success ? "Código copiado" : "No se pudo copiar");
    if (success) {
      setTimeout(() => setCopied(false), 1500);
    }
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border/70 bg-muted/40">
      <div className="absolute right-4 top-4 z-10">
        <Button size="sm" variant="secondary" onClick={handleCopy}>
          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          {copied ? "Copiado" : "Copiar"}
        </Button>
      </div>
      <div
        className="overflow-x-auto p-6 text-sm"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}
