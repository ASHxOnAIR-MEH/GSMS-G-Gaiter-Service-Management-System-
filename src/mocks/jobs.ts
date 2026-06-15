import type { JobStatus, ServiceJob } from "@/types";
import { mockComplaints } from "./complaints";
import { mockMachines } from "./machines";

const jobStatuses: JobStatus[] = [
  "scheduled", "en_route", "on_site", "in_progress", "completed",
];

const defaultChecklist = [
  { label: "Visual inspection of unit", required: true },
  { label: "Run diagnostic self-test", required: true },
  { label: "Check power supply & cabling", required: true },
  { label: "Calibrate sensors", required: false },
  { label: "Replace faulty components", required: false },
  { label: "Verify telemetry readings", required: true },
  { label: "Client sign-off", required: true },
];

export const mockJobs: ServiceJob[] = Array.from({ length: 12 }, (_, i) => {
  const complaint = mockComplaints[i % mockComplaints.length];
  const machine = mockMachines.find((m) => m.id === complaint.machineId) ?? mockMachines[0];
  const status = jobStatuses[i % jobStatuses.length];

  return {
    id: `j-${String(i + 1).padStart(4, "0")}`,
    jobNumber: `JOB-2026-${String(i + 1).padStart(4, "0")}`,
    complaintId: complaint.id,
    machineId: machine.id,
    machineName: machine.name,
    clientName: machine.clientName,
    status,
    priority: complaint.priority,
    scheduledFor: new Date(2026, 5, 15 + (i % 5), 9 + (i % 8), 0).toISOString(),
    location: machine.location,
    estimatedDuration: 60 + (i % 4) * 30,
    checklist: defaultChecklist.map((c, idx) => ({
      id: `chk-${i}-${idx}`,
      label: c.label,
      required: c.required,
      completed: status === "completed" ? true : status === "in_progress" ? idx < 3 : false,
    })),
    partsUsed:
      status === "completed" || status === "in_progress"
        ? [
            { partId: "p-001", partName: "Pressure Sensor", quantity: 1 },
            { partId: "p-002", partName: "Filter Cartridge", quantity: 2 },
          ]
        : [],
    notes: status === "completed" ? "Issue resolved. Unit restored to operational state." : undefined,
  };
});
