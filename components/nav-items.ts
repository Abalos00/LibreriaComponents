import {
  BookOpen,
  ClipboardList,
  Home,
  LayoutGrid,
  Lightbulb
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export const navItems: NavItem[] = [
  { label: "Inicio", href: "/", icon: Home },
  { label: "Catálogo", href: "/catalog", icon: LayoutGrid },
  { label: "Guía", href: "/guia", icon: Lightbulb },
  { label: "Documentación", href: "/docs", icon: BookOpen },
  { label: "Solicitar", href: "/request", icon: ClipboardList }
];
