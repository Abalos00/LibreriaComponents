"use client";

import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type TopbarSearchProps = {
  className?: string;
};

export function TopbarSearch({ className }: TopbarSearchProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const searchParamsString = useMemo(() => searchParams.toString(), [searchParams]);
  const currentQuery = searchParams.get("q") ?? "";
  const [value, setValue] = useState(currentQuery);

  useEffect(() => {
    setValue(currentQuery);
  }, [currentQuery]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      const params = new URLSearchParams(searchParamsString);

      if (value) {
        params.set("q", value);
      } else {
        params.delete("q");
      }

      const href = `/catalog${params.toString() ? `?${params.toString()}` : ""}`;

      if (pathname.startsWith("/catalog")) {
        if (value !== currentQuery) {
          router.replace(href, { scroll: false });
        }
        return;
      }

      if (value) {
        router.push(href);
      }
    }, 250);

    return () => clearTimeout(timeout);
  }, [value, pathname, router, searchParamsString, currentQuery]);

  return (
    <div className={cn("relative w-full", className)}>
      <label htmlFor="global-search" className="sr-only">
        Buscar componentes
      </label>
      <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
      <Input
        id="global-search"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Buscar componentes"
        className="pl-9"
      />
    </div>
  );
}
