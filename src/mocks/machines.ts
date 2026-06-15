import type { Machine, MachineHealth, MachineStatus } from "@/types";

const cities: { city: string; state: string; region: string; lat: number; lng: number; pincode: string }[] = [
  { city: "Mumbai", state: "Maharashtra", region: "West", lat: 19.076, lng: 72.8777, pincode: "400001" },
  { city: "Delhi", state: "Delhi", region: "North", lat: 28.6139, lng: 77.209, pincode: "110001" },
  { city: "Chennai", state: "Tamil Nadu", region: "South", lat: 13.0827, lng: 80.2707, pincode: "600001" },
  { city: "Kolkata", state: "West Bengal", region: "East", lat: 22.5726, lng: 88.3639, pincode: "700001" },
  { city: "Bengaluru", state: "Karnataka", region: "South", lat: 12.9716, lng: 77.5946, pincode: "560001" },
  { city: "Hyderabad", state: "Telangana", region: "South", lat: 17.385, lng: 78.4867, pincode: "500001" },
  { city: "Pune", state: "Maharashtra", region: "West", lat: 18.5204, lng: 73.8567, pincode: "411001" },
  { city: "Ahmedabad", state: "Gujarat", region: "West", lat: 23.0225, lng: 72.5714, pincode: "380001" },
  { city: "Jaipur", state: "Rajasthan", region: "North", lat: 26.9124, lng: 75.7873, pincode: "302001" },
  { city: "Lucknow", state: "Uttar Pradesh", region: "North", lat: 26.8467, lng: 80.9462, pincode: "226001" },
];

const clients = [
  "Apollo Hospitals",
  "Fortis Healthcare",
  "Max Super Speciality",
  "Manipal Hospitals",
  "Narayana Health",
  "AIIMS",
  "Medanta",
  "Kokilaben Hospital",
];

const models = ["GG-Pro X200", "GG-Compact C100", "GG-Elite E500", "GG-Lite L50"];

const statuses: MachineStatus[] = ["operational", "operational", "operational", "maintenance", "fault", "offline"];

function healthFromScore(score: number): MachineHealth {
  if (score >= 90) return "excellent";
  if (score >= 75) return "good";
  if (score >= 60) return "fair";
  if (score >= 40) return "poor";
  return "critical";
}

function seeded(i: number, max: number) {
  return Math.abs(Math.sin(i * 12.9898) * 43758.5453) % max;
}

export const mockMachines: Machine[] = Array.from({ length: 48 }, (_, i) => {
  const loc = cities[i % cities.length];
  const client = clients[i % clients.length];
  const status = statuses[Math.floor(seeded(i, statuses.length))];
  const healthScore =
    status === "fault" ? 25 + Math.floor(seeded(i + 1, 20))
    : status === "maintenance" ? 55 + Math.floor(seeded(i + 2, 20))
    : status === "offline" ? 40 + Math.floor(seeded(i + 3, 15))
    : 78 + Math.floor(seeded(i + 4, 22));

  const idNum = String(i + 1).padStart(4, "0");

  return {
    id: `m-${idNum}`,
    serialNumber: `GG-${loc.region.slice(0, 1)}${idNum}-${2024 + (i % 2)}`,
    model: models[i % models.length],
    name: `${models[i % models.length]} · ${loc.city}`,
    status,
    health: healthFromScore(healthScore),
    healthScore,
    clientId: `c-${(i % clients.length) + 1}`,
    clientName: client,
    region: loc.region,
    location: {
      lat: loc.lat + (seeded(i, 0.6) - 0.3),
      lng: loc.lng + (seeded(i + 5, 0.6) - 0.3),
      address: `Plot ${10 + i}, Medical Tech Park`,
      city: loc.city,
      state: loc.state,
      pincode: loc.pincode,
    },
    installedAt: new Date(2024, i % 12, (i % 27) + 1).toISOString(),
    lastServicedAt: new Date(2026, 4, (i % 27) + 1).toISOString(),
    nextServiceDue: new Date(2026, 7, (i % 27) + 1).toISOString(),
    warrantyExpiry: new Date(2027, i % 12, 1).toISOString(),
    firmwareVersion: `v${2 + (i % 2)}.${i % 9}.${i % 5}`,
    uptimePercent: 90 + Math.floor(seeded(i + 6, 10)),
    totalRuntimeHours: 2000 + Math.floor(seeded(i, 6000)),
    qrCode: `GSMS-M-${idNum}`,
    specs: [
      { label: "Power", value: "230V / 50Hz" },
      { label: "Capacity", value: `${20 + (i % 30)} units/hr` },
      { label: "Weight", value: `${45 + (i % 20)} kg` },
      { label: "Dimensions", value: "120 × 80 × 95 cm" },
    ],
    telemetry: {
      temperature: 36 + Math.floor(seeded(i, 12)),
      pressure: 95 + Math.floor(seeded(i + 1, 20)),
      vibration: Math.round(seeded(i + 2, 5) * 10) / 10,
      cycleCount: 1000 + Math.floor(seeded(i, 9000)),
      errorCount: status === "fault" ? 3 + Math.floor(seeded(i, 8)) : Math.floor(seeded(i, 2)),
      lastReading: new Date(2026, 5, 15, 8, i % 60).toISOString(),
    },
  };
});

export function getMachineById(id: string): Machine | undefined {
  return mockMachines.find((m) => m.id === id || m.qrCode === id);
}
