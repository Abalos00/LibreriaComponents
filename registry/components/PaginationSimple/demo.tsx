"use client";

import { useState } from "react";
import { PaginationSimple } from "@/registry/components/PaginationSimple/component";

export function PaginationSimpleDemo() {
  const [current, setCurrent] = useState(2);

  return (
    <PaginationSimple total={5} current={current} onPageChange={setCurrent} />
  );
}
