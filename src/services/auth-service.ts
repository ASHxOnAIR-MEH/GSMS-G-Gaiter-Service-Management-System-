import type { AuthSession, LoginCredentials, User, UserRole } from "@/types";
import { mockUsers } from "@/mocks/users";
import { delay } from "@/lib/utils";
import { USE_MOCKS } from "./api-client";

/**
 * Auth service — mock implementation.
 * Any password is accepted for the demo accounts. Swap to `request()` calls
 * when integrating the real backend.
 */
export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthSession> {
    if (USE_MOCKS) {
      await delay(600);
      const user = mockUsers.find(
        (u) => u.email.toLowerCase() === credentials.email.toLowerCase()
      );
      if (!user) {
        throw new Error("No account found for that email. Try a demo account.");
      }
      return {
        user,
        token: `mock-token-${user.id}-${Date.now()}`,
        expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 8).toISOString(),
      };
    }
    // return request<AuthSession>("/auth/login", { method: "POST", body: JSON.stringify(credentials) });
    throw new Error("Live backend not configured.");
  },

  async loginAs(role: UserRole): Promise<AuthSession> {
    await delay(300);
    const user = mockUsers.find((u) => u.role === role)!;
    return {
      user,
      token: `mock-token-${user.id}-${Date.now()}`,
      expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 8).toISOString(),
    };
  },

  async register(payload: Partial<User> & { password: string }): Promise<AuthSession> {
    await delay(600);
    const user: User = {
      id: `u-${Date.now()}`,
      name: payload.name ?? "New User",
      email: payload.email ?? "user@ggaiter.com",
      role: payload.role ?? "client",
      status: "active",
      createdAt: new Date().toISOString(),
    };
    return {
      user,
      token: `mock-token-${user.id}`,
      expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 8).toISOString(),
    };
  },

  async logout(): Promise<void> {
    await delay(200);
  },
};
