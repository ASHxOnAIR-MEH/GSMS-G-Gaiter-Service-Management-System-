import type { InventoryItem, StockStatus } from "@/types";

const parts = [
  { name: "Pressure Sensor", category: "Sensors", price: 4500 },
  { name: "Filter Cartridge", category: "Consumables", price: 850 },
  { name: "Control Board PCB", category: "Electronics", price: 12500 },
  { name: "Drive Motor", category: "Mechanical", price: 18900 },
  { name: "Display Panel", category: "Electronics", price: 9200 },
  { name: "Power Supply Unit", category: "Electronics", price: 6700 },
  { name: "Vibration Damper", category: "Mechanical", price: 1200 },
  { name: "Cooling Fan", category: "Mechanical", price: 950 },
  { name: "Calibration Kit", category: "Tools", price: 3400 },
  { name: "Cable Harness", category: "Electronics", price: 2100 },
  { name: "Seal Ring Set", category: "Consumables", price: 480 },
  { name: "Firmware Dongle", category: "Tools", price: 1500 },
];

const warehouses = ["Mumbai DC", "Delhi DC", "Chennai DC", "Kolkata DC"];

function statusFromQty(qty: number, reorder: number): StockStatus {
  if (qty === 0) return "out_of_stock";
  if (qty <= reorder * 0.5) return "reorder";
  if (qty <= reorder) return "low_stock";
  return "in_stock";
}

export const mockInventory: InventoryItem[] = parts.flatMap((part, i) =>
  warehouses.slice(0, 2 + (i % 3)).map((wh, w) => {
    const reorder = 10 + (i % 5) * 5;
    const qty = (i * 7 + w * 13) % 60;
    return {
      id: `inv-${i}-${w}`,
      sku: `SKU-${String(i + 1).padStart(3, "0")}-${w}`,
      name: part.name,
      category: part.category,
      quantity: qty,
      reorderLevel: reorder,
      unitPrice: part.price,
      warehouse: wh,
      status: statusFromQty(qty, reorder),
      lastRestocked: new Date(2026, 4, (i + w) % 27 + 1).toISOString(),
      supplier: ["MedTech Supplies", "Precision Parts Co", "BioSystems Ltd"][i % 3],
    };
  })
);
