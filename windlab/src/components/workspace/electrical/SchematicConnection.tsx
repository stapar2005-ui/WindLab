"use client";

type SchematicConnectionProps = {
  from: { x: number; y: number };
  to: { x: number; y: number };
  highlighted: boolean;
};

export default function SchematicConnection({
  from,
  to,
  highlighted,
}: SchematicConnectionProps) {
  const color = highlighted ? "#4ade80" : "#475569";
  const width = highlighted ? 2.5 : 1.5;

  return (
    <path
      d={`M ${from.x} ${from.y} L ${to.x} ${to.y}`}
      stroke={color}
      strokeWidth={width}
      fill="none"
      strokeDasharray={highlighted ? "6,4" : "2,3"}
      markerEnd="url(#arrow)"
    />
  );
}
