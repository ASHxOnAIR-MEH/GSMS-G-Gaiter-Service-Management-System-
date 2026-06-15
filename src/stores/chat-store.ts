"use client";

import { create } from "zustand";
import type { ChatChannel, ChatMessage } from "@/types";
import { mockChannels, mockMessages } from "@/mocks/chat";

interface ChatState {
  channels: ChatChannel[];
  messages: Record<string, ChatMessage[]>;
  activeChannelId: string | null;
  setActiveChannel: (id: string) => void;
  sendMessage: (channelId: string, content: string, senderId: string, senderName: string) => void;
}

export const useChatStore = create<ChatState>((set, get) => ({
  channels: mockChannels,
  messages: mockMessages,
  activeChannelId: mockChannels[0]?.id ?? null,

  setActiveChannel(id) {
    set((s) => ({
      activeChannelId: id,
      channels: s.channels.map((c) => (c.id === id ? { ...c, unreadCount: 0 } : c)),
    }));
  },

  sendMessage(channelId, content, senderId, senderName) {
    const message: ChatMessage = {
      id: `m-${Date.now()}`,
      channelId,
      senderId,
      senderName,
      content,
      timestamp: new Date().toISOString(),
      status: "sent",
    };
    set((s) => {
      const existing = s.messages[channelId] ?? [];
      return {
        messages: { ...s.messages, [channelId]: [...existing, message] },
        channels: s.channels.map((c) =>
          c.id === channelId ? { ...c, lastMessage: message } : c
        ),
      };
    });

    // Simulate an auto-reply for demo realism.
    setTimeout(() => {
      const reply: ChatMessage = {
        id: `m-${Date.now()}-r`,
        channelId,
        senderId: "bot",
        senderName: get().channels.find((c) => c.id === channelId)?.name ?? "Team",
        content: "Noted, thanks for the update. I'll follow up shortly.",
        timestamp: new Date().toISOString(),
        status: "delivered",
      };
      set((s) => ({
        messages: {
          ...s.messages,
          [channelId]: [...(s.messages[channelId] ?? []), reply],
        },
      }));
    }, 1400);
  },
}));
