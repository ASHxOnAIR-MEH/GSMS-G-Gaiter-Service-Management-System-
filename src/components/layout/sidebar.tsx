"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { ChevronLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/shared/logo";
import { Icon } from "@/components/shared/icon";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useUIStore } from "@/stores/ui-store";
import { NAVIGATION } from "@/lib/navigation";
import type { UserRole } from "@/types";

function isActive(pathname: string, href: string): boolean {
  if (href.split("/").length <= 2) return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Sidebar({ role }: { role: UserRole }) {
  const pathname = usePathname();
  const { sidebarCollapsed, toggleSidebar } = useUIStore();
  const sections = NAVIGATION[role];

  return (
    <motion.aside
      animate={{ width: sidebarCollapsed ? 76 : 256 }}
      transition={{ duration: 0.2 }}
      className="sticky top-0 hidden h-screen shrink-0 flex-col border-r bg-card md:flex"
    >
      <div className={cn("flex h-16 items-center border-b px-4", sidebarCollapsed && "justify-center px-0")}>
        <Logo collapsed={sidebarCollapsed} />
      </div>

      <ScrollArea className="flex-1 px-3 py-4">
        <nav className="space-y-6">
          {sections.map((section) => (
            <div key={section.title}>
              {!sidebarCollapsed && (
                <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  {section.title}
                </p>
              )}
              <ul className="space-y-1">
                {section.items.map((item) => {
                  const active = isActive(pathname, item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        title={sidebarCollapsed ? item.label : undefined}
                        className={cn(
                          "group relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                          active
                            ? "bg-primary/10 text-primary"
                            : "text-muted-foreground hover:bg-accent hover:text-foreground",
                          sidebarCollapsed && "justify-center px-0"
                        )}
                      >
                        {active && (
                          <motion.span
                            layoutId={`active-${role}`}
                            className="absolute left-0 h-5 w-1 rounded-r-full bg-primary"
                          />
                        )}
                        <Icon name={item.icon} className="h-[18px] w-[18px] shrink-0" />
                        {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </ScrollArea>

      <div className="border-t p-3">
        <Button
          variant="ghost"
          size="sm"
          onClick={toggleSidebar}
          className={cn("w-full justify-start gap-3 text-muted-foreground", sidebarCollapsed && "justify-center")}
        >
          <ChevronLeft className={cn("h-4 w-4 transition-transform", sidebarCollapsed && "rotate-180")} />
          {!sidebarCollapsed && "Collapse"}
        </Button>
      </div>
    </motion.aside>
  );
}
