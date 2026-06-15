import { cn } from "@/lib/utils";
import {
  COMPLAINT_STATUS_LABELS,
  COMPLAINT_STATUS_STYLES,
  MACHINE_STATUS_LABELS,
  MACHINE_STATUS_STYLES,
  PRIORITY_LABELS,
  PRIORITY_STYLES,
  STOCK_STATUS_LABELS,
  STOCK_STATUS_STYLES,
} from "@/lib/constants";
import type {
  ComplaintPriority,
  ComplaintStatus,
  MachineStatus,
  StockStatus,
} from "@/types";

const base =
  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium";

export function ComplaintStatusBadge({ status }: { status: ComplaintStatus }) {
  return (
    <span className={cn(base, COMPLAINT_STATUS_STYLES[status])}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {COMPLAINT_STATUS_LABELS[status]}
    </span>
  );
}

export function PriorityBadge({ priority }: { priority: ComplaintPriority }) {
  return <span className={cn(base, PRIORITY_STYLES[priority])}>{PRIORITY_LABELS[priority]}</span>;
}

export function MachineStatusBadge({ status }: { status: MachineStatus }) {
  return (
    <span className={cn(base, MACHINE_STATUS_STYLES[status])}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {MACHINE_STATUS_LABELS[status]}
    </span>
  );
}

export function StockStatusBadge({ status }: { status: StockStatus }) {
  return <span className={cn(base, STOCK_STATUS_STYLES[status])}>{STOCK_STATUS_LABELS[status]}</span>;
}
