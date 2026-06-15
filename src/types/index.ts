/**
 * GSMS - Core Type Definitions
 * Central, type-safe domain model shared across stores, services and UI.
 */

// ---------------------------------------------------------------------------
// Auth & Users
// ---------------------------------------------------------------------------

export type UserRole = "super_admin" | "coordinator" | "technician" | "client";

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  avatar?: string;
  status: "active" | "inactive" | "suspended";
  region?: string;
  organization?: string;
  createdAt: string;
  lastActive?: string;
}

export interface AuthSession {
  user: User;
  token: string;
  expiresAt: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

// ---------------------------------------------------------------------------
// Machines
// ---------------------------------------------------------------------------

export type MachineStatus =
  | "operational"
  | "maintenance"
  | "fault"
  | "offline"
  | "decommissioned";

export type MachineHealth = "excellent" | "good" | "fair" | "poor" | "critical";

export interface Machine {
  id: string;
  serialNumber: string;
  model: string;
  name: string;
  status: MachineStatus;
  health: MachineHealth;
  healthScore: number; // 0 - 100
  clientId: string;
  clientName: string;
  region: string;
  location: GeoLocation;
  installedAt: string;
  lastServicedAt?: string;
  nextServiceDue?: string;
  warrantyExpiry?: string;
  firmwareVersion: string;
  uptimePercent: number;
  totalRuntimeHours: number;
  qrCode: string;
  specs: MachineSpec[];
  telemetry: MachineTelemetry;
}

export interface MachineSpec {
  label: string;
  value: string;
}

export interface MachineTelemetry {
  temperature: number;
  pressure: number;
  vibration: number;
  cycleCount: number;
  errorCount: number;
  lastReading: string;
}

export interface GeoLocation {
  lat: number;
  lng: number;
  address: string;
  city: string;
  state: string;
  pincode: string;
}

// ---------------------------------------------------------------------------
// Complaints / Service Tickets
// ---------------------------------------------------------------------------

export type ComplaintStatus =
  | "open"
  | "assigned"
  | "in_progress"
  | "on_hold"
  | "resolved"
  | "closed";

export type ComplaintPriority = "low" | "medium" | "high" | "critical";

export type ComplaintCategory =
  | "mechanical"
  | "electrical"
  | "software"
  | "calibration"
  | "consumable"
  | "installation"
  | "other";

export interface Complaint {
  id: string;
  ticketNumber: string;
  title: string;
  description: string;
  status: ComplaintStatus;
  priority: ComplaintPriority;
  category: ComplaintCategory;
  machineId: string;
  machineName: string;
  clientId: string;
  clientName: string;
  region: string;
  assignedTechnicianId?: string;
  assignedTechnicianName?: string;
  createdAt: string;
  updatedAt: string;
  resolvedAt?: string;
  slaDeadline: string;
  slaBreached: boolean;
  attachments: Attachment[];
  timeline: ComplaintEvent[];
}

export interface ComplaintEvent {
  id: string;
  type: "created" | "assigned" | "status_change" | "comment" | "resolved";
  message: string;
  actor: string;
  timestamp: string;
}

export interface Attachment {
  id: string;
  name: string;
  type: string;
  url: string;
  size: number;
}

// ---------------------------------------------------------------------------
// Technician Workflow
// ---------------------------------------------------------------------------

export type JobStatus =
  | "scheduled"
  | "en_route"
  | "on_site"
  | "in_progress"
  | "completed"
  | "cancelled";

export interface ServiceJob {
  id: string;
  jobNumber: string;
  complaintId: string;
  machineId: string;
  machineName: string;
  clientName: string;
  status: JobStatus;
  priority: ComplaintPriority;
  scheduledFor: string;
  location: GeoLocation;
  estimatedDuration: number; // minutes
  checklist: ChecklistItem[];
  partsUsed: PartUsage[];
  notes?: string;
}

export interface ChecklistItem {
  id: string;
  label: string;
  completed: boolean;
  required: boolean;
}

export interface PartUsage {
  partId: string;
  partName: string;
  quantity: number;
}

// ---------------------------------------------------------------------------
// Inventory
// ---------------------------------------------------------------------------

export type StockStatus = "in_stock" | "low_stock" | "out_of_stock" | "reorder";

export interface InventoryItem {
  id: string;
  sku: string;
  name: string;
  category: string;
  quantity: number;
  reorderLevel: number;
  unitPrice: number;
  warehouse: string;
  status: StockStatus;
  lastRestocked: string;
  supplier: string;
}

// ---------------------------------------------------------------------------
// Chat & Notifications
// ---------------------------------------------------------------------------

export interface ChatChannel {
  id: string;
  name: string;
  type: "direct" | "group" | "ticket";
  participants: string[];
  lastMessage?: ChatMessage;
  unreadCount: number;
  avatar?: string;
}

export interface ChatMessage {
  id: string;
  channelId: string;
  senderId: string;
  senderName: string;
  senderAvatar?: string;
  content: string;
  timestamp: string;
  status: "sent" | "delivered" | "read";
  attachments?: Attachment[];
}

export type NotificationType =
  | "complaint"
  | "machine"
  | "job"
  | "inventory"
  | "system"
  | "chat";

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  priority: "low" | "medium" | "high";
  actionUrl?: string;
}

// ---------------------------------------------------------------------------
// Analytics
// ---------------------------------------------------------------------------

export interface MetricCard {
  label: string;
  value: string | number;
  change: number; // percent
  trend: "up" | "down" | "neutral";
  icon?: string;
}

export interface TimeSeriesPoint {
  date: string;
  value: number;
  [key: string]: string | number;
}

export interface RegionStat {
  region: string;
  state: string;
  lat: number;
  lng: number;
  machines: number;
  activeComplaints: number;
  technicians: number;
  health: number;
}

// ---------------------------------------------------------------------------
// Generic API
// ---------------------------------------------------------------------------

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}
