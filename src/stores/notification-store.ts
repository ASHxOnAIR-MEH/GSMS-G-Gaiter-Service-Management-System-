"use client";

import { create } from "zustand";
import type { Notification } from "@/types";
import { notificationService } from "@/services/data-service";

interface NotificationState {
  notifications: Notification[];
  loading: boolean;
  unreadCount: number;
  load: () => Promise<void>;
  markRead: (id: string) => void;
  markAllRead: () => void;
  remove: (id: string) => void;
}

export const useNotificationStore = create<NotificationState>((set, get) => ({
  notifications: [],
  loading: false,
  unreadCount: 0,

  async load() {
    set({ loading: true });
    const notifications = await notificationService.list();
    set({
      notifications,
      loading: false,
      unreadCount: notifications.filter((n) => !n.read).length,
    });
  },

  markRead(id) {
    set((s) => {
      const notifications = s.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      );
      return { notifications, unreadCount: notifications.filter((n) => !n.read).length };
    });
  },

  markAllRead() {
    set((s) => ({
      notifications: s.notifications.map((n) => ({ ...n, read: true })),
      unreadCount: 0,
    }));
  },

  remove(id) {
    set((s) => {
      const notifications = s.notifications.filter((n) => n.id !== id);
      return { notifications, unreadCount: notifications.filter((n) => !n.read).length };
    });
  },
}));
