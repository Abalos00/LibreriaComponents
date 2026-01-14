export const toastDemoSnippet = `"use client";

import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export function ToastDemoButton() {
  return (
    <Button
      variant="secondary"
      onClick={() =>
        toast.success("Componente guardado", {
          description: "Tu snippet está listo para compartir."
        })
      }
    >
      Ver toast
    </Button>
  );
}`;
