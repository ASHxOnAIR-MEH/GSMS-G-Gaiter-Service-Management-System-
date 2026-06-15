import Link from "next/link";
import { Activity, CheckCircle2 } from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { ThemeToggle } from "@/components/shared/theme-toggle";

const highlights = [
  "Role-based dashboards for every team",
  "Live machine telemetry & deployment map",
  "SLA-aware complaint resolution workflow",
  "Multi-warehouse inventory intelligence",
];

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Brand panel */}
      <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-primary via-primary to-secondary p-12 text-primary-foreground lg:flex">
        <div className="absolute inset-0 opacity-10 [background-image:radial-gradient(circle_at_2px_2px,white_1px,transparent_0)] [background-size:32px_32px]" />
        <Link href="/" className="relative z-10">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/15 backdrop-blur">
              <Activity className="h-5 w-5" strokeWidth={2.5} />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-base font-bold">GSMS</span>
              <span className="text-[10px] uppercase tracking-wider opacity-80">
                G-Gaiter Service
              </span>
            </div>
          </div>
        </Link>

        <div className="relative z-10 space-y-6">
          <h2 className="max-w-md text-3xl font-bold leading-tight">
            One console to manage your entire medical machine fleet.
          </h2>
          <ul className="space-y-3">
            {highlights.map((h) => (
              <li key={h} className="flex items-center gap-3 text-sm opacity-90">
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                {h}
              </li>
            ))}
          </ul>
        </div>

        <p className="relative z-10 text-sm opacity-70">
          © 2026 G-Gaiter Systems · Enterprise Medical Technology
        </p>
      </div>

      {/* Form panel */}
      <div className="flex flex-col">
        <div className="flex items-center justify-between p-6 lg:hidden">
          <Logo />
          <ThemeToggle />
        </div>
        <div className="hidden justify-end p-6 lg:flex">
          <ThemeToggle />
        </div>
        <div className="flex flex-1 items-center justify-center px-6 pb-12">
          <div className="w-full max-w-sm">{children}</div>
        </div>
      </div>
    </div>
  );
}
