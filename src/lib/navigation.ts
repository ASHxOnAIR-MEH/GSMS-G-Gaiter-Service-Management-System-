import type { UserRole } from "@/types";

export interface NavItem {
  label: string;
  href: string;
  icon: string; // lucide icon name
  badge?: string;
}

export interface NavSection {
  title: string;
  items: NavItem[];
}

/**
 * Role-based navigation map. Each role surfaces only the modules
 * relevant to its responsibilities.
 */
export const NAVIGATION: Record<UserRole, NavSection[]> = {
  super_admin: [
    {
      title: "Overview",
      items: [
        { label: "Dashboard", href: "/super-admin", icon: "LayoutDashboard" },
        { label: "Analytics", href: "/super-admin/analytics", icon: "BarChart3" },
        { label: "Deployment Map", href: "/super-admin/map", icon: "Map" },
      ],
    },
    {
      title: "Operations",
      items: [
        { label: "Complaints", href: "/super-admin/complaints", icon: "Ticket" },
        { label: "Machines", href: "/super-admin/machines", icon: "Cpu" },
        { label: "Inventory", href: "/super-admin/inventory", icon: "Package" },
      ],
    },
    {
      title: "Management",
      items: [
        { label: "Users", href: "/super-admin/users", icon: "Users" },
        { label: "Messages", href: "/super-admin/chat", icon: "MessageSquare" },
        { label: "Settings", href: "/super-admin/settings", icon: "Settings" },
      ],
    },
  ],
  coordinator: [
    {
      title: "Overview",
      items: [
        { label: "Dashboard", href: "/coordinator", icon: "LayoutDashboard" },
        { label: "Deployment Map", href: "/coordinator/map", icon: "Map" },
      ],
    },
    {
      title: "Operations",
      items: [
        { label: "Complaints", href: "/coordinator/complaints", icon: "Ticket" },
        { label: "Machines", href: "/coordinator/machines", icon: "Cpu" },
        { label: "Technicians", href: "/coordinator/technicians", icon: "HardHat" },
        { label: "Inventory", href: "/coordinator/inventory", icon: "Package" },
      ],
    },
    {
      title: "Communication",
      items: [
        { label: "Messages", href: "/coordinator/chat", icon: "MessageSquare" },
      ],
    },
  ],
  technician: [
    {
      title: "Workspace",
      items: [
        { label: "Dashboard", href: "/technician", icon: "LayoutDashboard" },
        { label: "My Jobs", href: "/technician/jobs", icon: "ClipboardList" },
        { label: "Machines", href: "/technician/machines", icon: "Cpu" },
      ],
    },
    {
      title: "Communication",
      items: [
        { label: "Messages", href: "/technician/chat", icon: "MessageSquare" },
      ],
    },
  ],
  client: [
    {
      title: "Overview",
      items: [
        { label: "Dashboard", href: "/client", icon: "LayoutDashboard" },
        { label: "My Machines", href: "/client/machines", icon: "Cpu" },
      ],
    },
    {
      title: "Support",
      items: [
        { label: "My Complaints", href: "/client/complaints", icon: "Ticket" },
        { label: "New Request", href: "/client/complaints/new", icon: "PlusCircle" },
        { label: "Messages", href: "/client/chat", icon: "MessageSquare" },
      ],
    },
  ],
};
