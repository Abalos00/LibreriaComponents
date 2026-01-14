"use client";

import { Copy, Pencil, Trash2, Share2 } from "lucide-react";

import { ContextMenu } from "@/registry/components/ContextMenu/component";

export function ContextMenuDemo() {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-border/70 bg-card/60 p-4">
      <div>
        <p className="text-sm font-semibold">Tarjeta de recurso</p>
        <p className="text-sm text-muted-foreground">Acciones rapidas para editar.</p>
      </div>
      <ContextMenu
        label="Opciones"
        actions={[
          { id: "edit", label: "Editar", icon: Pencil },
          { id: "duplicate", label: "Duplicar", icon: Copy },
          { id: "share", label: "Compartir", icon: Share2 },
          {
            id: "delete",
            label: "Eliminar",
            icon: Trash2,
            variant: "danger",
            dividerBefore: true
          }
        ]}
      />
    </div>
  );
}
