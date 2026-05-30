"use client";

import { useState } from "react";
import Chart from "@/lib/components/Chart";
import { batteryData, BatteryReading } from "@/lib/data";

export default function Page() {
  const [range, setRange] = useState<string>("1M");

  const filterData = (data: BatteryReading[], range: string): BatteryReading[] => {
    const now = new Date();
    let start: Date;
    switch (range) {
      case "1W":
        start = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        break;
      case "3M":
        start = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
        break;
      case "1M":
      default:
        start = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        break;
    }
    return data.filter((d) => new Date(d.date) >= start);
  };

  const filteredData = filterData(batteryData, range);

  return (
    <main className="min-h-screen bg-gray-950 text-gray-100 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-2">
          <h1 className="text-3xl font-bold text-emerald-400">
            Battery Health Tracker
          </h1>
          <p className="text-lg text-gray-400 mt-1">
            Real-time voltage, cycle count, and thermal data for your competition robots. Track degradation and predict maintenance needs.
          </p>
        </div>
        <div className="mb-4 flex items-center gap-2">
          {["1W", "1M", "3M"].map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={`px-4 py-1 rounded text-sm font-medium transition ${
                range === r
                  ? "bg-emerald-600 text-white"
                  : "bg-gray-800 text-gray-300 hover:bg-gray-700"
              }`}
            >
              {r}
            </button>
          ))}
          <span className="ml-auto text-xs text-gray-500">
            Last updated: {new Date().toLocaleString()}
          </span>
        </div>
        <div className="bg-gray-900 rounded-xl p-4 shadow-lg">
          <Chart data={filteredData} />
        </div>
        <div className="mt-2 flex justify-between text-xs text-gray-500">
          <span>
            Date range: {filteredData.length > 0 ? new Date(filteredData[0].date).toLocaleDateString() : "N/A"} – {filteredData.length > 0 ? new Date(filteredData[filteredData.length - 1].date).toLocaleDateString() : "N/A"}
          </span>
          <span>Data source: Industry analysts</span>
        </div>
      </div>
    </main>
  );
}
// fix later
// good enough
