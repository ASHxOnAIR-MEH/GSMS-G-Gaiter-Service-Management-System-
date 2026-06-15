import type {
  Complaint,
  ComplaintCategory,
  ComplaintPriority,
  ComplaintStatus,
} from "@/types";
import { mockMachines } from "./machines";
import { mockTechnicians } from "./users";

const titles = [
  "Machine not powering on",
  "Abnormal vibration during operation",
  "Calibration drift detected",
  "Display showing error code E-204",
  "Overheating during extended cycles",
  "Consumable cartridge jam",
  "Firmware update failed",
  "Intermittent connectivity loss",
  "Pressure reading out of range",
  "Routine preventive maintenance",
];

const categories: ComplaintCategory[] = [
  "mechanical", "electrical", "software", "calibration", "consumable", "installation",
];
const priorities: ComplaintPriority[] = ["low", "medium", "high", "critical"];
const statuses: ComplaintStatus[] = [
  "open", "assigned", "in_progress", "on_hold", "resolved", "closed",
];

function seeded(i: number, max: number) {
  return Math.floor((Math.abs(Math.sin(i * 7.123) * 99991) % 1) * max);
}

export const mockComplaints: Complaint[] = Array.from({ length: 36 }, (_, i) => {
  const machine = mockMachines[i % mockMachines.length];
  const status = statuses[seeded(i, statuses.length)];
  const priority = priorities[seeded(i + 1, priorities.length)];
  const tech = mockTechnicians[seeded(i, mockTechnicians.length)];
  const assigned = status !== "open";
  const created = new Date(2026, 5, (i % 14) + 1, 9, (i * 7) % 60);
  const slaDays = priority === "critical" ? 1 : priority === "high" ? 2 : 4;
  const sla = new Date(created.getTime() + slaDays * 86400000);

  return {
    id: `t-${String(i + 1).padStart(4, "0")}`,
    ticketNumber: `GSMS-${2026}-${String(i + 1).padStart(4, "0")}`,
    title: titles[i % titles.length],
    description:
      "Reported during routine operation. Requires field inspection and diagnostic run to confirm root cause and restore full functionality.",
    status,
    priority,
    category: categories[i % categories.length],
    machineId: machine.id,
    machineName: machine.name,
    clientId: machine.clientId,
    clientName: machine.clientName,
    region: machine.region,
    assignedTechnicianId: assigned ? tech.id : undefined,
    assignedTechnicianName: assigned ? tech.name : undefined,
    createdAt: created.toISOString(),
    updatedAt: new Date(created.getTime() + 3600000).toISOString(),
    resolvedAt: status === "resolved" || status === "closed"
      ? new Date(created.getTime() + 2 * 86400000).toISOString()
      : undefined,
    slaDeadline: sla.toISOString(),
    slaBreached: status !== "resolved" && status !== "closed" && sla.getTime() < Date.now(),
    attachments: i % 3 === 0
      ? [{ id: `a-${i}`, name: "diagnostic-report.pdf", type: "application/pdf", url: "#", size: 248000 }]
      : [],
    timeline: [
      {
        id: `ev-${i}-1`,
        type: "created",
        message: "Complaint registered by client",
        actor: machine.clientName,
        timestamp: created.toISOString(),
      },
      ...(assigned
        ? [{
            id: `ev-${i}-2`,
            type: "assigned" as const,
            message: `Assigned to ${tech.name}`,
            actor: "Priya Nair",
            timestamp: new Date(created.getTime() + 1800000).toISOString(),
          }]
        : []),
    ],
  };
});

export function getComplaintById(id: string): Complaint | undefined {
  return mockComplaints.find((c) => c.id === id || c.ticketNumber === id);
}
