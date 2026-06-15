"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  BarChart3,
  Cpu,
  Map,
  MessageSquare,
  Package,
  ShieldCheck,
  Ticket,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/shared/logo";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { APP_FULL_NAME } from "@/lib/constants";

const features = [
  { icon: Ticket, title: "Complaint Management", desc: "Track, triage and resolve service tickets with SLA monitoring." },
  { icon: Cpu, title: "Machine Fleet", desc: "Live health, telemetry and lifecycle for every deployed unit." },
  { icon: Map, title: "Deployment Map", desc: "Interactive India-wide map of machines, regions and field teams." },
  { icon: BarChart3, title: "Analytics", desc: "Operational dashboards across complaints, uptime and revenue." },
  { icon: Package, title: "Inventory", desc: "Multi-warehouse spare parts with reorder intelligence." },
  { icon: MessageSquare, title: "Real-time Chat", desc: "Coordinate clients, coordinators and technicians in one thread." },
];

const fade = {
  hidden: { opacity: 0, y: 20 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }),
};

export default function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-hidden gradient-mesh">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Logo />
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button asChild variant="ghost" className="hidden sm:inline-flex">
            <Link href="/login">Sign in</Link>
          </Button>
          <Button asChild variant="gradient">
            <Link href="/login">
              Launch Console <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6">
        <section className="flex flex-col items-center pb-16 pt-16 text-center md:pt-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border bg-card/60 px-4 py-1.5 text-sm font-medium text-muted-foreground backdrop-blur"
          >
            <ShieldCheck className="h-4 w-4 text-primary" />
            Enterprise Medical Service Platform
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="max-w-4xl text-balance text-4xl font-bold tracking-tight md:text-6xl"
          >
            Service management for the{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              G-Gaiter
            </span>{" "}
            medical fleet
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 max-w-2xl text-pretty text-lg text-muted-foreground"
          >
            {APP_FULL_NAME} unifies complaints, field service, inventory, analytics and
            live deployment monitoring into a single role-based console.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <Button asChild size="lg" variant="gradient">
              <Link href="/login">
                Explore the dashboards <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/login">View demo accounts</Link>
            </Button>
          </motion.div>
        </section>

        <section className="grid gap-4 pb-24 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              custom={i}
              variants={fade}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="group rounded-xl border bg-card/70 p-6 shadow-sm backdrop-blur transition-all hover:shadow-md"
            >
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mb-1.5 font-semibold">{f.title}</h3>
              <p className="text-sm text-muted-foreground">{f.desc}</p>
            </motion.div>
          ))}
        </section>
      </main>

      <footer className="border-t bg-card/40 py-6 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 text-sm text-muted-foreground sm:flex-row">
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4 text-primary" />
            <span>© 2026 G-Gaiter Systems. Frontend demo build.</span>
          </div>
          <span>Built with Next.js 15 · React 19 · TypeScript</span>
        </div>
      </footer>
    </div>
  );
}
