"use client";

import { useEffect, useState } from "react";
import { AutoSaveIndicator, AutoSaveStatus } from "@/registry/components/AutoSaveIndicator/component";

const statuses: AutoSaveStatus[] = ["saving", "saved", "idle", "error"];

export function AutoSaveIndicatorDemo() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % statuses.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return <AutoSaveIndicator status={statuses[index]} />;
}
