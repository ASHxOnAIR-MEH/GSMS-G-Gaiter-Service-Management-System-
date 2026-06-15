import { delay } from "@/lib/utils";
import { mockMachines, getMachineById } from "@/mocks/machines";
import { mockComplaints, getComplaintById } from "@/mocks/complaints";
import { mockJobs } from "@/mocks/jobs";
import { mockInventory } from "@/mocks/inventory";
import { allUsers, mockTechnicians } from "@/mocks/users";
import { mockNotifications } from "@/mocks/notifications";
import type {
  Complaint,
  InventoryItem,
  Machine,
  Notification,
  ServiceJob,
  User,
} from "@/types";

/**
 * Read-oriented data services backed by the mock layer.
 * Each function mirrors a future REST endpoint for clean backend swap-in.
 */

export const machineService = {
  async list(): Promise<Machine[]> {
    await delay();
    return mockMachines;
  },
  async get(id: string): Promise<Machine | undefined> {
    await delay(250);
    return getMachineById(id);
  },
  async byClient(clientName: string): Promise<Machine[]> {
    await delay();
    return mockMachines.filter((m) => m.clientName === clientName);
  },
};

export const complaintService = {
  async list(): Promise<Complaint[]> {
    await delay();
    return mockComplaints;
  },
  async get(id: string): Promise<Complaint | undefined> {
    await delay(250);
    return getComplaintById(id);
  },
  async byClient(clientName: string): Promise<Complaint[]> {
    await delay();
    return mockComplaints.filter((c) => c.clientName === clientName);
  },
  async byTechnician(techId: string): Promise<Complaint[]> {
    await delay();
    return mockComplaints.filter((c) => c.assignedTechnicianId === techId);
  },
};

export const jobService = {
  async list(): Promise<ServiceJob[]> {
    await delay();
    return mockJobs;
  },
  async get(id: string): Promise<ServiceJob | undefined> {
    await delay(250);
    return mockJobs.find((j) => j.id === id);
  },
};

export const inventoryService = {
  async list(): Promise<InventoryItem[]> {
    await delay();
    return mockInventory;
  },
};

export const userService = {
  async list(): Promise<User[]> {
    await delay();
    return allUsers;
  },
  async technicians(): Promise<User[]> {
    await delay();
    return mockTechnicians;
  },
};

export const notificationService = {
  async list(): Promise<Notification[]> {
    await delay(200);
    return mockNotifications;
  },
};
