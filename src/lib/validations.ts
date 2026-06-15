import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().min(1, "Email is required").email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  rememberMe: z.boolean().optional(),
});
export type LoginInput = z.infer<typeof loginSchema>;

export const registerSchema = z
  .object({
    name: z.string().min(2, "Name is required"),
    email: z.string().email("Enter a valid email"),
    organization: z.string().min(2, "Organization is required"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string(),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });
export type RegisterInput = z.infer<typeof registerSchema>;

export const forgotPasswordSchema = z.object({
  email: z.string().email("Enter a valid email"),
});
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;

export const complaintSchema = z.object({
  title: z.string().min(5, "Provide a short title"),
  machineId: z.string().min(1, "Select a machine"),
  category: z.enum([
    "mechanical", "electrical", "software", "calibration", "consumable", "installation", "other",
  ]),
  priority: z.enum(["low", "medium", "high", "critical"]),
  description: z.string().min(20, "Describe the issue in at least 20 characters"),
});
export type ComplaintInput = z.infer<typeof complaintSchema>;
