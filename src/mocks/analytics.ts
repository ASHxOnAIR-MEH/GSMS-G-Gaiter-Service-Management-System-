import type { RegionStat, TimeSeriesPoint } from "@/types";

export const complaintTrend: TimeSeriesPoint[] = [
  { date: "Jan", value: 42, resolved: 38 },
  { date: "Feb", value: 51, resolved: 47 },
  { date: "Mar", value: 48, resolved: 45 },
  { date: "Apr", value: 63, resolved: 55 },
  { date: "May", value: 58, resolved: 54 },
  { date: "Jun", value: 71, resolved: 60 },
];

export const machineHealthDistribution = [
  { name: "Excellent", value: 22, color: "#22c55e" },
  { name: "Good", value: 14, color: "#0d9488" },
  { name: "Fair", value: 7, color: "#f59e0b" },
  { name: "Poor", value: 3, color: "#fb923c" },
  { name: "Critical", value: 2, color: "#ef4444" },
];

export const slaPerformance: TimeSeriesPoint[] = [
  { date: "Mon", value: 94 },
  { date: "Tue", value: 91 },
  { date: "Wed", value: 96 },
  { date: "Thu", value: 88 },
  { date: "Fri", value: 92 },
  { date: "Sat", value: 97 },
  { date: "Sun", value: 95 },
];

export const categoryBreakdown = [
  { category: "Mechanical", count: 24 },
  { category: "Electrical", count: 18 },
  { category: "Software", count: 15 },
  { category: "Calibration", count: 12 },
  { category: "Consumable", count: 9 },
  { category: "Installation", count: 5 },
];

export const regionStats: RegionStat[] = [
  { region: "West", state: "Maharashtra", lat: 19.076, lng: 72.8777, machines: 14, activeComplaints: 6, technicians: 4, health: 88 },
  { region: "North", state: "Delhi", lat: 28.6139, lng: 77.209, machines: 11, activeComplaints: 8, technicians: 3, health: 82 },
  { region: "South", state: "Tamil Nadu", lat: 13.0827, lng: 80.2707, machines: 13, activeComplaints: 4, technicians: 5, health: 91 },
  { region: "East", state: "West Bengal", lat: 22.5726, lng: 88.3639, machines: 6, activeComplaints: 3, technicians: 2, health: 79 },
  { region: "South", state: "Karnataka", lat: 12.9716, lng: 77.5946, machines: 9, activeComplaints: 2, technicians: 3, health: 93 },
  { region: "West", state: "Gujarat", lat: 23.0225, lng: 72.5714, machines: 5, activeComplaints: 1, technicians: 2, health: 90 },
  { region: "North", state: "Rajasthan", lat: 26.9124, lng: 75.7873, machines: 4, activeComplaints: 2, technicians: 1, health: 85 },
  { region: "South", state: "Telangana", lat: 17.385, lng: 78.4867, machines: 7, activeComplaints: 3, technicians: 2, health: 87 },
];

export const revenueTrend: TimeSeriesPoint[] = [
  { date: "Jan", value: 1240000 },
  { date: "Feb", value: 1480000 },
  { date: "Mar", value: 1390000 },
  { date: "Apr", value: 1720000 },
  { date: "May", value: 1650000 },
  { date: "Jun", value: 1920000 },
];
