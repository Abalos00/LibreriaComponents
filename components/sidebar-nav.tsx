"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Briefcase, FileText, Github, Linkedin, Mail } from "lucide-react";

import { navItems } from "@/components/nav-items";
import { cn } from "@/lib/utils";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/Abalos00",
    icon: Github
  },
  {
    label: "Portafolio",
    href: "https://willydev.cl/",
    icon: Briefcase
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/guillermo-abalos-v/",
    icon: Linkedin
  },
  {
    label: "Correo",
    href: "mailto:g.abalos.v@gmail.com",
    icon: Mail
  },
  {
    label: "CV",
    href: "/cv/CV_Guillermo_Abalos.pdf",
    icon: FileText
  }
];

type SidebarNavProps = {
  collapsed?: boolean;
  onNavigate?: () => void;
};

export function SidebarNav({ collapsed = false, onNavigate }: SidebarNavProps) {
  const pathname = usePathname();

  return (
    <div className={cn("flex h-full flex-col gap-6", collapsed && "items-center")}>
      <div
        className={cn(
          "flex items-center gap-2 px-3 text-sm font-semibold",
          collapsed && "justify-center px-2"
        )}
      >
        <span className="h-2 w-2 rounded-full bg-primary" />
        {!collapsed ? <span>WillyDev Components</span> : null}
      </div>

      <nav
        className={cn("flex flex-1 flex-col gap-1", collapsed && "items-center")}
        aria-label="Navegación principal"
      >
        {navItems.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === item.href
              : pathname.startsWith(item.href);
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              aria-current={isActive ? "page" : undefined}
              title={collapsed ? item.label : undefined}
              className={cn(
                "group flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:bg-muted/60 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none",
                isActive
                  ? "bg-primary/15 text-primary"
                  : "text-muted-foreground",
                collapsed && "justify-center px-2"
              )}
            >
              <Icon className="h-4 w-4" />
              {!collapsed ? <span>{item.label}</span> : null}
            </Link>
          );
        })}
      </nav>

      {!collapsed ? (
        <div className="space-y-3">
          <div className="rounded-2xl border border-dashed border-border/70 bg-muted/40 px-3 py-3 text-xs text-muted-foreground">
            Consejo: busca por etiquetas para encontrar bloques rápido.
          </div>
          <div className="flex items-center gap-2 px-1">
            {socialLinks.map((item) => {
              const Icon = item.icon;
              const isExternal = item.href.startsWith("http");
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noreferrer" : undefined}
                  aria-label={item.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border/70 bg-muted/30 text-muted-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
                >
                  <Icon className="h-4 w-4" />
                </Link>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
}
