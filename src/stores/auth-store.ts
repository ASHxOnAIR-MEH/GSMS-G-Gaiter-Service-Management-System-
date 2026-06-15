"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AuthSession, LoginCredentials, User, UserRole } from "@/types";
import { authService } from "@/services/auth-service";

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: (credentials: LoginCredentials) => Promise<User>;
  loginAs: (role: UserRole) => Promise<User>;
  logout: () => Promise<void>;
  clearError: () => void;
}

function persistSession(session: AuthSession) {
  if (typeof window !== "undefined") {
    localStorage.setItem("gsms_token", session.token);
  }
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      async login(credentials) {
        set({ isLoading: true, error: null });
        try {
          const session = await authService.login(credentials);
          persistSession(session);
          set({
            user: session.user,
            token: session.token,
            isAuthenticated: true,
            isLoading: false,
          });
          return session.user;
        } catch (e) {
          const message = e instanceof Error ? e.message : "Login failed";
          set({ isLoading: false, error: message });
          throw e;
        }
      },

      async loginAs(role) {
        set({ isLoading: true, error: null });
        const session = await authService.loginAs(role);
        persistSession(session);
        set({
          user: session.user,
          token: session.token,
          isAuthenticated: true,
          isLoading: false,
        });
        return session.user;
      },

      async logout() {
        await authService.logout();
        if (typeof window !== "undefined") localStorage.removeItem("gsms_token");
        set({ user: null, token: null, isAuthenticated: false });
      },

      clearError() {
        set({ error: null });
      },
    }),
    {
      name: "gsms-auth",
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
