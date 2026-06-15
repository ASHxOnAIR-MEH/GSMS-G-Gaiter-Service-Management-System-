"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { Sidebar } from "./sidebar";
import { Topbar } from "./topbar";
import { useAuthStore } from "@/stores/auth-store";
import { ROLE_HOME } from "@/lib/constants";
import type { UserRole } from "@/types";

/**
 * Client-side route guard + shell. Redirects unauthenticated users to login
 * and bounces users who land on a dashboard that doesn't match their role.
 */
export function DashboardShell({
  role,
  children,
}: {
  role: UserRole;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { user, isAuthenticated } = useAuthStore();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Allow zustand persist to rehydrate before deciding.
    const t = setTimeout(() => {
      if (!isAuthenticated || !user) {
        router.replace("/login");
      } else if (user.role !== role) {
        router.replace(ROLE_HOME[user.role]);
      } else {
        setReady(true);
      }
    }, 50);
    return () => clearTimeout(t);
  }, [isAuthenticated, user, role, router]);

  if (!ready) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-muted/30">
      <Sidebar role={role} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar role={role} />
        <main className="flex-1 p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}
