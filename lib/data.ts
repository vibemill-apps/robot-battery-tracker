export interface BatteryReading {
  date: string; // ISO format
  voltage: number; // volts
  temperature: number; // Celsius
  cycleCount: number;
  healthScore: number; // 0-100
}

export interface MaintenanceEvent {
  date: string;
  action: string;
  notes: string;
}

export const batteryData: BatteryReading[] = [
  { date: "2025-03-01T00:00:00Z", voltage: 12.5, temperature: 25, cycleCount: 10, healthScore: 95 },
  { date: "2025-03-03T00:00:00Z", voltage: 12.4, temperature: 26, cycleCount: 12, healthScore: 94 },
  { date: "2025-03-05T00:00:00Z", voltage: 12.3, temperature: 27, cycleCount: 15, healthScore: 93 },
  { date: "2025-03-07T00:00:00Z", voltage: 12.2, temperature: 28, cycleCount: 18, healthScore: 91 },
  { date: "2025-03-09T00:00:00Z", voltage: 12.1, temperature: 30, cycleCount: 20, healthScore: 90 },
  { date: "2025-03-11T00:00:00Z", voltage: 12.0, temperature: 32, cycleCount: 23, healthScore: 88 },
  { date: "2025-03-13T00:00:00Z", voltage: 11.9, temperature: 33, cycleCount: 25, healthScore: 86 },
  { date: "2025-03-15T00:00:00Z", voltage: 11.8, temperature: 35, cycleCount: 28, healthScore: 84 },
  { date: "2025-03-17T00:00:00Z", voltage: 11.7, temperature: 36, cycleCount: 30, healthScore: 82 },
  { date: "2025-03-19T00:00:00Z", voltage: 11.6, temperature: 38, cycleCount: 33, healthScore: 80 },
  { date: "2025-03-21T00:00:00Z", voltage: 11.5, temperature: 40, cycleCount: 35, healthScore: 78 },
  { date: "2025-03-23T00:00:00Z", voltage: 11.4, temperature: 41, cycleCount: 38, healthScore: 75 },
  { date: "2025-03-25T00:00:00Z", voltage: 11.3, temperature: 43, cycleCount: 40, healthScore: 73 },
  { date: "2025-03-27T00:00:00Z", voltage: 11.2, temperature: 44, cycleCount: 42, healthScore: 70 },
  { date: "2025-03-29T00:00:00Z", voltage: 11.1, temperature: 45, cycleCount: 45, healthScore: 68 },
  { date: "2025-03-31T00:00:00Z", voltage: 11.0, temperature: 46, cycleCount: 48, healthScore: 65 },
];

export const maintenanceEvents: MaintenanceEvent[] = [
  { date: "2025-03-10", action: "Replaced connector", notes: "Corrosion on terminals" },
  { date: "2025-03-20", action: "Balanced cells", notes: "Cell voltage deviation > 0.1V" },
];
// good enough
// tweak
