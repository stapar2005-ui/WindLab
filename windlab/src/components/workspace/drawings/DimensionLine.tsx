"use client";

import type { VerificationStatus } from "@/types/turbine";

type DimensionLineProps = {
  /** Start point [x, y] in SVG coordinates. */
  from: [number, number];
  /** End point [x, y] in SVG coordinates. */
  to: [number, number];
  /** Dimension label text. */
  label: string;
  /** Verification status for color coding. */
  status: VerificationStatus;
  /** Whether dimension lines are visible. */
  visible: boolean;
};

const STATUS_COLORS: Record<VerificationStatus, string> = {
  verified: "#4ade80",
  calculated: "#22c55e",
  provisional: "#fbbf24",
  TBD: "#94a3b8",
};

export default function DimensionLine({
  from,
  to,
  label,
  status,
  visible,
}: DimensionLineProps) {
  const [x1, y1] = from;
  const [x2, y2] = to;
  const color = STATUS_COLORS[status];

  if (!visible) {
    return null;
  }

  const midX = (x1 + x2) / 2;

  return (
    <g>
      {/* Extension lines */}
      <line
        x1={x1}
        y1={y1}
        x2={x1}
        y2={y1 - 12}
        stroke={color}
        strokeWidth={1}
        strokeDasharray="2,2"
        opacity={0.6}
      />
      <line
        x1={x2}
        y1={y2}
        x2={x2}
        y2={y2 - 12}
        stroke={color}
        strokeWidth={1}
        strokeDasharray="2,2"
        opacity={0.6}
      />

      {/* Dimension line with arrows */}
      <line
        x1={x1}
        y1={y1 - 12}
        x2={x2}
        y2={y2 - 12}
        stroke={color}
        strokeWidth={1.5}
        markerStart="url(#dimArrow)"
        markerEnd="url(#dimArrow)"
      />

      {/* Label background for readability */}
      <rect
        x={midX - 24}
        y={y1 - 20}
        width={48}
        height={12}
        fill="#0f172a"
        stroke={color}
        strokeWidth={1}
        rx={2}
        opacity={0.9}
      />

      {/* Label text */}
      <text
        x={midX}
        y={y1 - 10}
        fontFamily="monospace"
        fontSize={10}
        fill={color}
        textAnchor="middle"
        fontWeight="bold"
      >
        {label}
      </text>
    </g>
  );
}
