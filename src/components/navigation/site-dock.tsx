"use client";

import { Home, Info, LayoutGrid, Image, Mail } from "lucide-react";
import { DesktopNavbar } from "@/components/navigation/desktop-navbar";
import type { NavItem } from "@/components/ui/bottom-nav-bar";
import Dock from "@/components/ui/dock";

const items: NavItem[] = [
  { label: "Home", icon: Home, href: "/" },
  { label: "About", icon: Info, href: "/about" },
  { label: "What We Do", icon: LayoutGrid, href: "/what-we-do" },
  { label: "Our Works", icon: Image, href: "/works" },
  { label: "Contact", icon: Mail, href: "/contact" },
];

export function SiteDock() {
  return (
    <>
      <div className="pointer-events-none fixed inset-x-3 bottom-4 z-50 md:hidden">
        <Dock items={items} className="pointer-events-auto" />
      </div>
      <DesktopNavbar />
    </>
  );
}
