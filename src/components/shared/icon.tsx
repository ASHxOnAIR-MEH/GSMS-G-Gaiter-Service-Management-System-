"use client";

import { icons, type LucideProps } from "lucide-react";

interface IconProps extends LucideProps {
  name: string;
}

/**
 * Dynamic Lucide icon renderer used by data-driven navigation configs.
 * Falls back to a Circle if the icon name is not found.
 */
export function Icon({ name, ...props }: IconProps) {
  const LucideIcon = icons[name as keyof typeof icons] ?? icons.Circle;
  return <LucideIcon {...props} />;
}
