"use client";

import type { ReactNode } from "react";
import { useState } from "react";

import { MobileNav } from "@/components/mobile-nav";
import { SidebarNav } from "@/components/sidebar-nav";
import { Topbar } from "@/components/topbar";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

type AppShellProps = {
  children: ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen">
      <Topbar
        onOpenMobileNav={() => setMobileOpen(true)}
        onToggleSidebar={() => setCollapsed((prev) => !prev)}
        isSidebarCollapsed={collapsed}
      />

      <div className="flex pt-14">
        <aside
          className={cn(
            "sticky top-14 hidden h-[calc(100vh-56px)] shrink-0 border-r border-border/70 bg-background/80 px-3 py-4 backdrop-blur md:flex",
            collapsed ? "w-16" : "w-60"
          )}
        >
          <SidebarNav collapsed={collapsed} />
        </aside>

        <main className="min-h-[calc(100vh-56px)] flex-1 px-4 pb-24 pt-8 md:px-8 md:pb-12 lg:px-12">
          {children}
        </main>
      </div>

      <MobileNav />

      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="w-72 bg-background p-4">
          <SheetHeader>
            <SheetTitle>Menú</SheetTitle>
          </SheetHeader>
          <SidebarNav onNavigate={() => setMobileOpen(false)} />
        </SheetContent>
      </Sheet>
    </div>
  );
}
