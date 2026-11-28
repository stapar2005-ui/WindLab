"use client";

import type { ElectricalNode } from "@/types/turbine";

type SchematicNodeProps = {
  node: ElectricalNode;
  x: number;
  y: number;
  selected: boolean;
  highlighted: boolean;
  onSelect: (componentId: string | null) => void;
};

const TYPE_COLORS: Record<string, string> = {
  source: "#4ade80",
  storage: "#22c55e",
  load: "#fbbf24",
  protection: "#94a3b8",
  controller: "#60a5fa",
  connector: "#cbd5e1",
};

export default function SchematicNode({
  node,
  x,
  y,
  selected,
  highlighted,
  onSelect,
}: SchematicNodeProps) {
  const color = TYPE_COLORS[node.type];
  const isConceptual = node.componentId === null;
  const width = 110;
  const height = 55;
  const rx = 6;
  const badgeX = width - 24;
  const badgeTextX = width - 14;

  // All nodes show in both modes; some are mode-specific in explanation

  return (
    <g
      onClick={() => onSelect(node.componentId ?? null)}
      cursor="pointer"
      style={{ opacity: highlighted ? 1 : 0.5 }}
      transform={`translate(${x}, ${y})`}
    >
      {/* Selection ring */}
      {selected && (
        <rect
          x={-8}
          y={-8}
          width={width + 16}
          height={height + 16}
          rx={rx + 4}
          fill="none"
          stroke="#4ade80"
          strokeWidth={2}
        />
      )}

      {/* Highlight ring */}
      {highlighted && !selected && (
        <rect
          x={-4}
          y={-4}
          width={width + 8}
          height={height + 8}
          rx={rx + 2}
          fill="none"
          stroke="#60a5fa"
          strokeWidth={1.5}
        />
      )}

      {/* Component body */}
      <rect
        x={0}
        y={0}
        width={width}
        height={height}
        rx={rx}
        fill="#1e293b"
        stroke={color}
        strokeWidth={selected ? 3 : 2}
        style={{ opacity: isConceptual ? 0.85 : 1 }}
      />

      {/* Conceptual badge */}
      {isConceptual && (
        <>
          <rect
            x={badgeX}
            y={4}
            width={20}
            height={12}
            rx={3}
            fill="#94a3b8"
          />
          <text
            x={badgeTextX}
            y={13}
            fontFamily="monospace"
            fontSize={8}
            fill="#0f172a"
            textAnchor="middle"
          >
            TBD
          </text>
        </>
      )}

      {/* Node name */}
      <text
        x={width / 2}
        y={18}
        fontFamily="monospace"
        fontSize={11}
        fill="#e2e8f0"
        textAnchor="middle"
        fontWeight={selected ? "bold" : "normal"}
      >
        {node.name}
      </text>

      {/* Type label */}
      <text
        x={width / 2}
        y={32}
        fontFamily="monospace"
        fontSize={8}
        fill={color}
        textAnchor="middle"
      >
        {node.type}
      </text>

      {/* Key spec */}
      {node.specifications.nominalVoltage && (
        <text
          x={width / 2}
          y={45}
          fontFamily="monospace"
          fontSize={9}
          fill="#94a3b8"
          textAnchor="middle"
        >
          {node.specifications.nominalVoltage}
        </text>
      )}
    </g>
  );
}
