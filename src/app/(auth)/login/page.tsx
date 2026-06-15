"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Eye, EyeOff, Loader2, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuthStore } from "@/stores/auth-store";
import { loginSchema, type LoginInput } from "@/lib/validations";
import { ROLE_HOME, ROLE_LABELS } from "@/lib/constants";
import type { UserRole } from "@/types";

const demoAccounts: { role: UserRole; email: string }[] = [
  { role: "super_admin", email: "admin@ggaiter.com" },
  { role: "coordinator", email: "coordinator@ggaiter.com" },
  { role: "technician", email: "technician@ggaiter.com" },
  { role: "client", email: "client@ggaiter.com" },
];

export default function LoginPage() {
  const router = useRouter();
  const { login, loginAs, isLoading } = useAuthStore();
  const [showPassword, setShowPassword] = useState(false);

  const form = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "admin@ggaiter.com", password: "password", rememberMe: true },
  });

  async function onSubmit(values: LoginInput) {
    try {
      const user = await login(values);
      toast.success(`Welcome back, ${user.name.split(" ")[0]}`);
      router.push(ROLE_HOME[user.role]);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Login failed");
    }
  }

  async function quickLogin(role: UserRole) {
    const user = await loginAs(role);
    toast.success(`Signed in as ${ROLE_LABELS[role]}`);
    router.push(ROLE_HOME[user.role]);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight">Sign in to GSMS</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Enter your credentials to access the service console.
        </p>
      </div>

      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="you@ggaiter.com" {...form.register("email")} />
          {form.formState.errors.email && (
            <p className="text-xs text-destructive">{form.formState.errors.email.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="password">Password</Label>
            <Link href="/forgot-password" className="text-xs text-primary hover:underline">
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              {...form.register("password")}
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {form.formState.errors.password && (
            <p className="text-xs text-destructive">{form.formState.errors.password.message}</p>
          )}
        </div>

        <Button type="submit" className="w-full" variant="gradient" disabled={isLoading}>
          {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
          Sign in
        </Button>
      </form>

      <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground">
        <div className="h-px flex-1 bg-border" />
        <span className="flex items-center gap-1">
          <ShieldCheck className="h-3.5 w-3.5" /> Demo quick access
        </span>
        <div className="h-px flex-1 bg-border" />
      </div>

      <div className="grid grid-cols-2 gap-2">
        {demoAccounts.map((acc) => (
          <Button
            key={acc.role}
            variant="outline"
            size="sm"
            onClick={() => quickLogin(acc.role)}
            disabled={isLoading}
            className="justify-start"
          >
            {ROLE_LABELS[acc.role]}
          </Button>
        ))}
      </div>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Don&apos;t have an account?{" "}
        <Link href="/register" className="font-medium text-primary hover:underline">
          Request access
        </Link>
      </p>
    </motion.div>
  );
}
