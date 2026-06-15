import type {
  ComplaintPriority,
  ComplaintStatus,
  MachineStatus,
  StockStatus,
  UserRole,
} from "@/types";

export const APP_NAME = "GSMS";
export const APP_FULL_NAME = "G-Gaiter Service Management System";

// ---------------------------------------------------------------------------
// Role configuration
// ---------------------------------------------------------------------------

export const ROLE_LABELS: Record<UserRole, string> = {
  super_admin: "Super Admin",
  coordinator: "Coordinator",
  technician: "Technician",
  client: "Client",
};

export const ROLE_HOME: Record<UserRole, string> = {
  super_admin: "/super-admin",
  coordinator: "/coordinator",
  technician: "/technician",
  client: "/client",
};

// ---------------------------------------------------------------------------
// Status colour maps (tailwind utility tokens)
// ---------------------------------------------------------------------------

export const COMPLAINT_STATUS_STYLES: Record<ComplaintStatus, string> = {
  open: "bg-info/15 text-info border-info/30",
  assigned: "bg-primary/15 text-primary border-primary/30",
  in_progress: "bg-warning/15 text-warning border-warning/30",
  on_hold: "bg-muted text-muted-foreground border-border",
  resolved: "bg-success/15 text-success border-success/30",
  closed: "bg-muted text-muted-foreground border-border",
};

export const COMPLAINT_STATUS_LABELS: Record<ComplaintStatus, string> = {
  open: "Open",
  assigned: "Assigned",
  in_progress: "In Progress",
  on_hold: "On Hold",
  resolved: "Resolved",
  closed: "Closed",
};

export const PRIORITY_STYLES: Record<ComplaintPriority, string> = {
  low: "bg-muted text-muted-foreground border-border",
  medium: "bg-info/15 text-info border-info/30",
  high: "bg-warning/15 text-warning border-warning/30",
  critical: "bg-destructive/15 text-destructive border-destructive/30",
};

export const PRIORITY_LABELS: Record<ComplaintPriority, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
  critical: "Critical",
};

export const MACHINE_STATUS_STYLES: Record<MachineStatus, string> = {
  operational: "bg-success/15 text-success border-success/30",
  maintenance: "bg-warning/15 text-warning border-warning/30",
  fault: "bg-destructive/15 text-destructive border-destructive/30",
  offline: "bg-muted text-muted-foreground border-border",
  decommissioned: "bg-muted text-muted-foreground border-border",
};

export const MACHINE_STATUS_LABELS: Record<MachineStatus, string> = {
  operational: "Operational",
  maintenance: "Maintenance",
  fault: "Fault",
  offline: "Offline",
  decommissioned: "Decommissioned",
};

export const STOCK_STATUS_STYLES: Record<StockStatus, string> = {
  in_stock: "bg-success/15 text-success border-success/30",
  low_stock: "bg-warning/15 text-warning border-warning/30",
  out_of_stock: "bg-destructive/15 text-destructive border-destructive/30",
  reorder: "bg-info/15 text-info border-info/30",
};

export const STOCK_STATUS_LABELS: Record<StockStatus, string> = {
  in_stock: "In Stock",
  low_stock: "Low Stock",
  out_of_stock: "Out of Stock",
  reorder: "Reorder",
};

// ---------------------------------------------------------------------------
// Chart palette (medical-tech inspired)
// ---------------------------------------------------------------------------

export const CHART_COLORS = {
  primary: "#0d9488",
  secondary: "#0ea5e9",
  accent: "#6366f1",
  success: "#22c55e",
  warning: "#f59e0b",
  danger: "#ef4444",
  muted: "#94a3b8",
};

export const CHART_SERIES = [
  "#0d9488",
  "#0ea5e9",
  "#6366f1",
  "#f59e0b",
  "#ec4899",
  "#22c55e",
];
