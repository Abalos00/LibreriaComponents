"use client";

import { KeyValueList } from "@/registry/components/KeyValueList/component";

export function KeyValueListDemo() {
  return (
    <KeyValueList
      title="Detalles del componente"
      items={[
        { label: "Version", value: "1.3.0" },
        { label: "Ultima actualizacion", value: "Hace 3 dias" },
        { label: "Mantainer", value: "Equipo UI" },
        { label: "Licencia", value: "MIT" }
      ]}
    />
  );
}
