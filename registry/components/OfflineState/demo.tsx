"use client";

import { useState } from "react";
import { OfflineState } from "@/registry/components/OfflineState/component";

export function OfflineStateDemo() {
  const [retryCount, setRetryCount] = useState(0);

  return (
    <div className="space-y-3">
      <OfflineState onRetry={() => setRetryCount((prev) => prev + 1)} />
      <p className="text-xs text-muted-foreground">
        Reintentos: {retryCount}
      </p>
    </div>
  );
}
