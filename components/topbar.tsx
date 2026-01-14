"use client";

import { Suspense } from "react";
import Link from "next/link";
import { Github, PanelLeft, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { TopbarSearch } from "@/components/topbar-search";

type TopbarProps = {
  onOpenMobileNav: () => void;
  onToggleSidebar: () => void;
  isSidebarCollapsed: boolean;
};

export function Topbar({
  onOpenMobileNav,
  onToggleSidebar,
  isSidebarCollapsed
}: TopbarProps) {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-border/70 bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-14 w-full items-center gap-3 px-4">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={onOpenMobileNav}
            aria-label="Abrir navegación"
          >
            <Menu className="h-5 w-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="hidden md:inline-flex"
            onClick={onToggleSidebar}
            aria-label={isSidebarCollapsed ? "Expandir sidebar" : "Colapsar sidebar"}
          >
            <PanelLeft className="h-5 w-5" />
          </Button>
          <Link
            href="/"
            className="hidden items-center gap-2 text-sm font-semibold md:flex"
          >
            <span className="h-2 w-2 rounded-full bg-primary" />
            WillyDev
          </Link>
        </div>

        <div className="ml-auto flex flex-1 items-center justify-end gap-3">
          <Suspense fallback={null}>
            <TopbarSearch className="max-w-xl flex-1" />
          </Suspense>

          <div className="flex items-center gap-2">
            <Button asChild size="sm" variant="secondary" className="hidden lg:inline-flex">
              <Link href="/catalog">Explorar</Link>
            </Button>
            <Button asChild size="sm" className="hidden lg:inline-flex">
              <Link href="/request">Solicitar</Link>
            </Button>
            <Button
              asChild
              size="icon"
              variant="ghost"
              aria-label="Ver repositorio en GitHub"
            >
              <Link href="https://github.com/Abalos00" target="_blank" rel="noreferrer">
                <Github className="h-4 w-4" />
              </Link>
            </Button>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
