"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Bell, Check, CheckCheck, X } from "lucide-react";
import { cn, timeAgo } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useNotificationStore } from "@/stores/notification-store";
import { Icon } from "@/components/shared/icon";
import type { NotificationType } from "@/types";

const typeIcon: Record<NotificationType, string> = {
  complaint: "Ticket",
  machine: "Cpu",
  job: "ClipboardList",
  inventory: "Package",
  system: "Settings",
  chat: "MessageSquare",
};

const typeColor: Record<NotificationType, string> = {
  complaint: "text-info bg-info/10",
  machine: "text-warning bg-warning/10",
  job: "text-success bg-success/10",
  inventory: "text-primary bg-primary/10",
  system: "text-muted-foreground bg-muted",
  chat: "text-secondary bg-secondary/10",
};

export function NotificationCenter() {
  const { notifications, unreadCount, load, markRead, markAllRead, remove } =
    useNotificationStore();

  useEffect(() => {
    if (notifications.length === 0) load();
  }, [notifications.length, load]);

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="relative" aria-label="Notifications">
          <Bell className="h-[1.2rem] w-[1.2rem]" />
          {unreadCount > 0 && (
            <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-semibold text-destructive-foreground">
              {unreadCount}
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-[380px] p-0">
        <div className="flex items-center justify-between border-b p-3">
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-semibold">Notifications</h3>
            {unreadCount > 0 && <Badge variant="secondary">{unreadCount} new</Badge>}
          </div>
          <Button variant="ghost" size="sm" className="h-7 gap-1 text-xs" onClick={markAllRead}>
            <CheckCheck className="h-3.5 w-3.5" /> Mark all read
          </Button>
        </div>

        <ScrollArea className="max-h-[400px]">
          <div className="divide-y">
            <AnimatePresence initial={false}>
              {notifications.map((n) => (
                <motion.div
                  key={n.id}
                  layout
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, x: 40 }}
                  className={cn("group relative flex gap-3 p-3", !n.read && "bg-primary/5")}
                >
                  <div className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-lg", typeColor[n.type])}>
                    <Icon name={typeIcon[n.type]} className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-medium leading-snug">{n.title}</p>
                      <span className="shrink-0 text-[11px] text-muted-foreground">{timeAgo(n.timestamp)}</span>
                    </div>
                    <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">{n.message}</p>
                    {n.actionUrl && (
                      <Link
                        href={n.actionUrl}
                        onClick={() => markRead(n.id)}
                        className="mt-1 inline-block text-xs font-medium text-primary hover:underline"
                      >
                        View details
                      </Link>
                    )}
                  </div>
                  <div className="flex flex-col gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                    {!n.read && (
                      <button
                        onClick={() => markRead(n.id)}
                        className="rounded p-1 hover:bg-accent"
                        aria-label="Mark read"
                      >
                        <Check className="h-3.5 w-3.5" />
                      </button>
                    )}
                    <button
                      onClick={() => remove(n.id)}
                      className="rounded p-1 hover:bg-accent"
                      aria-label="Dismiss"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {notifications.length === 0 && (
              <div className="p-8 text-center text-sm text-muted-foreground">
                You&apos;re all caught up.
              </div>
            )}
          </div>
        </ScrollArea>
      </PopoverContent>
    </Popover>
  );
}
