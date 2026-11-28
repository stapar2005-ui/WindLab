"use client";

import { useState, useMemo } from "react";
import {
  ELECTRICAL_NODES,
  MODE_A_CONNECTIONS,
  MODE_B_CONNECTIONS,
  ELECTRICAL_OPERATING_MODES,
  type ElectricalModeId,
} from "@/data/electrical";
import SchematicNode from "./SchematicNode";
import SchematicConnection from "./SchematicConnection";

type ElectricalCanvasProps = {
  /** Currently selected component ID from the shared workspace state. */
  selectedId: string | null;
  /** Callback when a component is selected in the schematic. */
  onSelect: (id: string | null) => void;
};

type NodePosition = { x: number; y: number };

// Fixed positions for the schematic layout (two columns: left = source/protection, right = load/storage)
const NODE_POSITIONS: Record<string, NodePosition> = {
  "node-generator": { x: 60, y: 100 },
  "node-fuse": { x: 60, y: 220 },
  "node-gen-protection": { x: 60, y: 340 },
  "node-voltage-regulator": { x: 60, y: 460 },
  "node-charge-controller": { x: 60, y: 340 },
  "node-battery": { x: 60, y: 580 },
  "node-regulated-output": { x: 60, y: 700 },
  "node-dump-load": { x: 300, y: 340 },
  "node-led-driver": { x: 340, y: 460 },
  "node-led": { x: 580, y: 460 },
};

function getConnectionsForMode(mode: ElectricalModeId) {
  return mode === "direct-led" ? MODE_A_CONNECTIONS : MODE_B_CONNECTIONS;
}

function getNodesForMode(mode: ElectricalModeId) {
  // Mode A (direct-led): generator, fuse, gen-protection, voltage-regulator, led-driver, led
  // Mode B (battery-assisted): generator, fuse, gen-protection, charge-controller, battery, regulated-output, led-driver, led, dump-load
  if (mode === "direct-led") {
    return ELECTRICAL_NODES.filter((n) =>
      [
        "node-generator",
        "node-fuse",
        "node-gen-protection",
        "node-voltage-regulator",
        "node-led-driver",
        "node-led",
      ].includes(n.id)
    );
  }
  return ELECTRICAL_NODES.filter((n) =>
    [
      "node-generator",
      "node-fuse",
      "node-gen-protection",
      "node-charge-controller",
      "node-battery",
      "node-regulated-output",
      "node-led-driver",
      "node-led",
      "node-dump-load",
    ].includes(n.id)
  );
}

export default function ElectricalCanvas({
  selectedId,
  onSelect,
}: ElectricalCanvasProps) {
  const [mode, setMode] = useState<ElectricalModeId>("direct-led");

  const nodes = useMemo(() => getNodesForMode(mode), [mode]);
  const connections = useMemo(() => getConnectionsForMode(mode), [mode]);

  return (
    <div className="flex flex-col h-full w-full min-w-0 bg-[#020617] relative overflow-hidden">
      {/* Header */}
      <div className="px-2 py-1.5 border-b border-zinc-800 bg-zinc-900/50 shrink-0 flex items-center justify-between">
        <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
          electrical schematic
        </span>
        <div className="flex items-center gap-3 text-[10px] font-mono">
          <span className="text-zinc-400">mode:</span>
          {ELECTRICAL_OPERATING_MODES.map((m) => (
            <button
              key={m.id}
              onClick={() => setMode(m.id)}
              className={`px-2 py-1 rounded text-[9px] font-mono border ${
                mode === m.id
                  ? "bg-green-900/30 text-green-400 border-green-500/50"
                  : "bg-zinc-800 text-zinc-400 border-zinc-700 hover:bg-zinc-700"
              } transition-colors`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* Schematic canvas */}
      <div className="flex-1 overflow-auto p-6 bg-[#020617] relative">
        <svg
          width="700"
          height="800"
          className="w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <marker
              id="arrow"
              markerWidth="8"
              markerHeight="8"
              refX="7"
              refY="3.5"
              orient="auto"
            >
              <polygon points="0,0 8,3.5 0,7" fill="currentColor" />
            </marker>
          </defs>

          {/* Draw connections first (behind nodes) */}
          {connections.map((conn) => {
            const fromPos = NODE_POSITIONS[conn.from];
            const toPos = NODE_POSITIONS[conn.to];
            if (!fromPos || !toPos) return null;
            return (
              <SchematicConnection
                key={`${conn.from}-${conn.to}`}
                from={{ x: fromPos.x + 55, y: fromPos.y + 27 }}
                to={{ x: toPos.x + 55, y: toPos.y + 27 }}
                highlighted={false}
              />
            );
          })}

          {/* Draw nodes */}
          {nodes.map((node) => {
            const pos = NODE_POSITIONS[node.id];
            if (!pos) return null;
            const isSelected = selectedId === node.componentId;
            return (
              <SchematicNode
                key={node.id}
                node={node}
                x={pos.x}
                y={pos.y}
                selected={isSelected}
                highlighted={false}
                onSelect={onSelect}
              />
            );
          })}

          {/* Mode labels */}
          <text
            x={120}
            y={70}
            fontFamily="monospace"
            fontSize={9}
            fill="#94a3b8"
          >
            Power flow direction: left → right
          </text>
        </svg>

        {/* Notice */}
        <div className="mt-2 p-2 bg-zinc-900/50 border border-zinc-800 rounded">
          <p className="text-[9px] font-mono text-zinc-500">
            Conceptual schematic — not a live electrical simulation. No ratings verified.
          </p>
        </div>
      </div>
    </div>
  );
}
