import type { ChatChannel, ChatMessage } from "@/types";

export const mockChannels: ChatChannel[] = [
  {
    id: "ch-001",
    name: "Priya Nair",
    type: "direct",
    participants: ["u-002", "u-001"],
    unreadCount: 2,
    avatar: "https://api.dicebear.com/7.x/initials/svg?seed=Priya%20Nair",
    lastMessage: {
      id: "msg-l1",
      channelId: "ch-001",
      senderId: "u-002",
      senderName: "Priya Nair",
      content: "The Mumbai deployment is ready for sign-off.",
      timestamp: new Date(Date.now() - 1000 * 60 * 8).toISOString(),
      status: "delivered",
    },
  },
  {
    id: "ch-002",
    name: "Ravi Kumar",
    type: "direct",
    participants: ["u-003", "u-001"],
    unreadCount: 0,
    avatar: "https://api.dicebear.com/7.x/initials/svg?seed=Ravi%20Kumar",
    lastMessage: {
      id: "msg-l2",
      channelId: "ch-002",
      senderId: "u-003",
      senderName: "Ravi Kumar",
      content: "On site now, starting diagnostics.",
      timestamp: new Date(Date.now() - 1000 * 60 * 42).toISOString(),
      status: "read",
    },
  },
  {
    id: "ch-003",
    name: "West Zone Field Team",
    type: "group",
    participants: ["u-002", "u-003", "u-005"],
    unreadCount: 5,
    avatar: "https://api.dicebear.com/7.x/initials/svg?seed=West%20Team",
    lastMessage: {
      id: "msg-l3",
      channelId: "ch-003",
      senderId: "u-005",
      senderName: "Sunita Rao",
      content: "Parts for GSMS-2026-0012 dispatched.",
      timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
      status: "read",
    },
  },
  {
    id: "ch-004",
    name: "Ticket GSMS-2026-0003",
    type: "ticket",
    participants: ["u-004", "u-002", "u-003"],
    unreadCount: 1,
    avatar: "https://api.dicebear.com/7.x/initials/svg?seed=Ticket",
    lastMessage: {
      id: "msg-l4",
      channelId: "ch-004",
      senderId: "u-004",
      senderName: "Apollo Hospitals",
      content: "Any update on the calibration issue?",
      timestamp: new Date(Date.now() - 1000 * 60 * 200).toISOString(),
      status: "delivered",
    },
  },
];

export const mockMessages: Record<string, ChatMessage[]> = {
  "ch-001": [
    {
      id: "m1", channelId: "ch-001", senderId: "u-002", senderName: "Priya Nair",
      content: "Good morning! Quick update on West Zone deployments.",
      timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(), status: "read",
    },
    {
      id: "m2", channelId: "ch-001", senderId: "u-001", senderName: "Arjun Mehta",
      content: "Morning Priya. Go ahead.",
      timestamp: new Date(Date.now() - 1000 * 60 * 25).toISOString(), status: "read",
    },
    {
      id: "m3", channelId: "ch-001", senderId: "u-002", senderName: "Priya Nair",
      content: "All 12 units installed at Kokilaben are operational. Telemetry looks healthy.",
      timestamp: new Date(Date.now() - 1000 * 60 * 12).toISOString(), status: "read",
    },
    {
      id: "m4", channelId: "ch-001", senderId: "u-002", senderName: "Priya Nair",
      content: "The Mumbai deployment is ready for sign-off.",
      timestamp: new Date(Date.now() - 1000 * 60 * 8).toISOString(), status: "delivered",
    },
  ],
  "ch-002": [
    {
      id: "m5", channelId: "ch-002", senderId: "u-001", senderName: "Arjun Mehta",
      content: "Ravi, can you prioritise the fault ticket at Fortis?",
      timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString(), status: "read",
    },
    {
      id: "m6", channelId: "ch-002", senderId: "u-003", senderName: "Ravi Kumar",
      content: "On site now, starting diagnostics.",
      timestamp: new Date(Date.now() - 1000 * 60 * 42).toISOString(), status: "read",
    },
  ],
};
