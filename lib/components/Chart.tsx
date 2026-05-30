"use client";

import { useState, useRef, useMemo } from "react";
import { BatteryReading } from "@/lib/data";

interface ChartProps {
  data: BatteryReading[];
}

interface TooltipInfo {
  x: number;
  y: number;
  date: string;
  voltage: number;
  temperature: number;
  cycleCount: number;
}

export default function Chart({ data }: ChartProps) {
  const [tooltip, setTooltip] = useState<TooltipInfo | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  // Chart dimensions
  const width = 800;
  const height = 400;
  const margin = { top: 20, right: 20, bottom: 30, left: 50 };
  const innerWidth = width - margin.left - margin.right;
  const innerHeight = height - margin.top - margin.bottom;

  // Compute scales
  const xScale = useMemo(() => {
    const minDate = new Date(data[0].date).getTime();
    const maxDate = new Date(data[data.length - 1].date).getTime();
    return (d: string) =>
      margin.left +
      ((new Date(d).getTime() - minDate) / (maxDate - minDate)) * innerWidth;
  }, [data, innerWidth]);

  const yScaleVoltage = useMemo(() => {
    const voltages = data.map((d) => d.voltage);
    const min = Math.min(...voltages) - 0.5;
    const max = Math.max(...voltages) + 0.5;
    return (v: number) =>
      margin.top + innerHeight - ((v - min) / (max - min)) * innerHeight;
  }, [data, innerHeight]);

  const yScaleTemperature = useMemo(() => {
    const temps = data.map((d) => d.temperature);
    const min = Math.min(...temps) - 5;
    const max = Math.max(...temps) + 5;
    return (t: number) =>
      margin.top + innerHeight - ((t - min) / (max - min)) * innerHeight;
  }, [data, innerHeight]);

  // Build path strings
  const voltagePath = useMemo(() => {
    return data
      .map(
        (d, i) =>
          `${i === 0 ? "M" : "L"}${xScale(d.date).toFixed(1)},${yScaleVoltage(d.voltage).toFixed(1)}`
      )
      .join(" ");
  }, [data, xScale, yScaleVoltage]);

  const temperaturePath = useMemo(() => {
    return data
      .map(
        (d, i) =>
          `${i === 0 ? "M" : "L"}${xScale(d.date).toFixed(1)},${yScaleTemperature(d.temperature).toFixed(1)}`
      )
      .join(" ");
  }, [data, xScale, yScaleTemperature]);

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    // Find closest data point
    let minDist = Infinity;
    let closestIndex = 0;
    data.forEach((d, i) => {
      const cx = xScale(d.date);
      const dist = Math.abs(mouseX - cx);
      if (dist < minDist) {
        minDist = dist;
        closestIndex = i;
      }
    });
    const d = data[closestIndex];
    setTooltip({
      x: xScale(d.date),
      y: yScaleVoltage(d.voltage), // approximate for tooltip position
      date: new Date(d.date).toLocaleDateString(),
      voltage: d.voltage,
      temperature: d.temperature,
      cycleCount: d.cycleCount,
    });
  };

  const handleMouseLeave = () => {
    setTooltip(null);
  };

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${width} ${height}`}
      className="w-full h-auto"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Axes */}
      <line
        x1={margin.left}
        y1={margin.top}
        x2={margin.left}
        y2={margin.top + innerHeight}
        stroke="#4B5563"
        strokeWidth={1}
      />
      <line
        x1={margin.left}
        y1={margin.top + innerHeight}
        x2={margin.left + innerWidth}
        y2={margin.top + innerHeight}
        stroke="#4B5563"
        strokeWidth={1}
      />
      {/* Y-axis labels */}
      <text x={margin.left - 10} y={margin.top + 10} textAnchor="end" fontSize="10" fill="#9CA3AF">
        Voltage
      </text>
      <text x={margin.left + innerWidth + 10} y={margin.top + 10} textAnchor="start" fontSize="10" fill="#9CA3AF">
        Temp
      </text>
      {/* Lines */}
      <path d={voltagePath} fill="none" stroke="#10B981" strokeWidth={2} />
      <path d={temperaturePath} fill="none" stroke="#F59E0B" strokeWidth={2} />
      {/* Data points */}
      {data.map((d, i) => (
        <circle
          key={i}
          cx={xScale(d.date)}
          cy={yScaleVoltage(d.voltage)}
          r={3}
          fill="#10B981"
        />
      ))}
      {data.map((d, i) => (
        <circle
          key={i}
          cx={xScale(d.date)}
          cy={yScaleTemperature(d.temperature)}
          r={3}
          fill="#F59E0B"
        />
      ))}
      {/* Tooltip */}
      {tooltip && (
        <g>
          <line
            x1={tooltip.x}
            y1={margin.top}
            x2={tooltip.x}
            y2={margin.top + innerHeight}
            stroke="#6B7280"
            strokeWidth={1}
            strokeDasharray="4 2"
          />
          <rect
            x={tooltip.x + 10}
            y={tooltip.y - 40}
            width={160}
            height={70}
            rx={4}
            fill="#1F2937"
            stroke="#374151"
            strokeWidth={1}
          />
          <text x={tooltip.x + 15} y={tooltip.y - 20} fontSize="12" fill="#F9FAFB">
            {tooltip.date}
          </text>
          <text x={tooltip.x + 15} y={tooltip.y - 5} fontSize="11" fill="#10B981">
            Voltage: {tooltip.voltage}V
          </text>
          <text x={tooltip.x + 15} y={tooltip.y + 9} fontSize="11" fill="#F59E0B">
            Temp: {tooltip.temperature}°C
          </text>
          <text x={tooltip.x + 15} y={tooltip.y + 23} fontSize="11" fill="#9CA3AF">
            Cycles: {tooltip.cycleCount}
          </text>
        </g>
      )}
    </svg>
  );
}
