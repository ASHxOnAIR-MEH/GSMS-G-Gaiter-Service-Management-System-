import { cn } from "@/lib/utils";
import { Activity } from "lucide-react";

interface LogoProps {
  collapsed?: boolean;
  className?: string;
}

export function Logo({ collapsed, className }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-secondary text-primary-foreground shadow-md">
        <Activity className="h-5 w-5" strokeWidth={2.5} />
      </div>
      {!collapsed && (
        <div className="flex flex-col leading-none">
          <span className="text-base font-bold tracking-tight">GSMS</span>
          <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
            G-Gaiter Service
          </span>
        </div>
      )}
    </div>
  );
}
