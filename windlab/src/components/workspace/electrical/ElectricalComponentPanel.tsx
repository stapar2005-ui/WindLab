"use client";

import {
  ELECTRICAL_NODES,
  PROTECTION_EXPLANATIONS,
} from "@/data/electrical";
import { TURBINE_COMPONENTS } from "@/data/turbine";

type ElectricalComponentPanelProps = {
  selectedId: string | null;
};

function formatSpec(val: string | number | null): string {
  if (val === null || val === undefined) return "TBD";
  return String(val);
}

export default function ElectricalComponentPanel({
  selectedId,
}: ElectricalComponentPanelProps) {
  // Find the electrical node matching the selected component
  const electricalNode = selectedId
    ? ELECTRICAL_NODES.find((n) => n.componentId === selectedId)
    : undefined;

  // Also get the Phase 1 component record if it exists
  const component = selectedId ? TURBINE_COMPONENTS[selectedId] : null;

  if (!selectedId) {
    return (
      <div className="flex flex-col h-full">
        <div className="px-2 py-1.5 border-b border-zinc-800 bg-zinc-900/50 shrink-0">
          <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
            electrical component
          </span>
        </div>
        <div className="flex-1 overflow-y-auto p-2 space-y-3">
          <div className="flex flex-col items-center justify-center h-full text-zinc-500">
            <span className="text-[10px] font-mono uppercase tracking-wider mb-1">
              no component selected
            </span>
            <span className="text-xs">
              select an electrical component from the schematic
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="px-2 py-1.5 border-b border-zinc-800 bg-zinc-900/50 shrink-0">
        <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
          electrical component
        </span>
      </div>

      <div className="flex-1 overflow-y-auto p-2 space-y-3">
        <div>
          <span className="block text-[10px] font-mono text-zinc-500 uppercase">
            name
          </span>
          <span className="text-sm font-mono text-white">
            {electricalNode?.name ?? component?.name ?? selectedId}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <span className="block text-[10px] font-mono text-zinc-500 uppercase">
              type
            </span>
            <span className="text-[11px] font-mono text-zinc-300 capitalize">
              {electricalNode?.type ?? "n/a"}
            </span>
          </div>
          <div>
            <span className="block text-[10px] font-mono text-zinc-500 uppercase">
              conceptual
            </span>
            <span className={`text-[11px] font-mono ${
              electricalNode?.componentId === null
                ? "text-amber-400"
                : "text-green-400"
            }`}>
              {electricalNode?.componentId === null ? "yes (TBD)" : "no"}
            </span>
          </div>
        </div>

        <div>
          <span className="block text-[10px] font-mono text-zinc-500 uppercase">
            function
          </span>
          <span className="text-[11px] font-mono text-zinc-300">
            {electricalNode?.explanation ?? component?.function ?? "TBD"}
          </span>
        </div>

        <div>
          <span className="block text-[10px] font-mono text-zinc-500 uppercase">
            purpose
          </span>
          <span className="text-[11px] font-mono text-zinc-300">
            {electricalNode?.purpose ?? "TBD"}
          </span>
        </div>

        <div>
          <span className="block text-[10px] font-mono text-zinc-500 uppercase">
            specifications
          </span>
          <div className="space-y-1 text-[11px] font-mono">
            {electricalNode &&
            Object.entries(electricalNode.specifications).length > 0 ? (
              Object.entries(electricalNode.specifications).map(
                ([key, val]) => (
                  <div
                    key={key}
                    className="flex justify-between"
                  >
                    <span className="text-zinc-400">{key}</span>
                    <span className="text-zinc-300">
                      {formatSpec(val)}
                    </span>
                  </div>
                )
              )
            ) : (
              <span className="text-zinc-500">none recorded</span>
            )}
          </div>
        </div>

        {component && (
          <div>
            <span className="block text-[10px] font-mono text-zinc-500 uppercase">
              phase 1 component
            </span>
            <span className="text-[11px] font-mono text-zinc-300 truncate">
              {component.id}
            </span>
          </div>
        )}

        <div>
          <span className="block text-[10px] font-mono text-zinc-500 uppercase">
            protection notes
          </span>
          <div className="space-y-1 text-[10px] font-mono text-zinc-400">
            {Object.entries(PROTECTION_EXPLANATIONS).map(
              ([key, text]) => (
                <div key={key} className="whitespace-pre-wrap">
                  <span className="text-amber-400 font-bold">
                    {key.replace(/([A-Z])/g, " $1").toUpperCase()}:
                  </span>
                  <span className="block ml-2">{text}</span>
                </div>
              )
            )}
          </div>
        </div>
      </div>

      <div className="px-2 py-1.5 border-t border-zinc-800 bg-zinc-900/50 shrink-0">
        <span className="text-[10px] font-mono text-zinc-500">
          source: phase 1 electrical data (src/data/electrical.ts)
        </span>
      </div>
    </div>
  );
}
