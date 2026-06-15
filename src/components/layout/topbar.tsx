"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { NotificationCenter } from "./notification-center";
import { UserMenu } from "./user-menu";
import { MobileNav } from "./mobile-nav";
import type { UserRole } from "@/types";

export function Topbar({ role }: { role: UserRole }) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b bg-background/80 px-4 backdrop-blur-xl md:px-6">
      <MobileNav role={role} />

      <div className="relative hidden max-w-md flex-1 sm:block">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search machines, tickets, clients…"
          className="pl-9"
          aria-label="Search"
        />
      </div>

      <div className="flex flex-1 items-center justify-end gap-1 sm:flex-none">
        <ThemeToggle />
        <NotificationCenter />
        <div className="mx-1 hidden h-6 w-px bg-border sm:block" />
        <UserMenu />
      </div>
    </header>
  );
}
