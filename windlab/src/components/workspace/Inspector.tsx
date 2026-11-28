"use client";

import { TURBINE_COMPONENTS } from "@/data/turbine";
import type { Component } from "@/types/turbine";

type Props = {
  selectedId: string | null;
};

function formatValue(value: string | number | null): string {
  if (value === null || value === undefined) return "TBD";
  return String(value);
}

function renderDimensions(component: Component): React.ReactNode {
  const entries = Object.entries(component.dimensions);
  if (entries.length === 0) {
    return <span className="text-zinc-500 font-mono text-[11px]">no dimensions recorded</span>;
  }
  return (
    <ul className="space-y-1 text-[11px] font-mono">
      {entries.map(([name, dim]) => (
        <li key={name} className="flex justify-between">
          <span className="text-zinc-400">{name}</span>
          <span className="text-zinc-200">{dim.value} mm</span>
          <span className={`text-[9px] px-1 py-0 rounded ${
            dim.status === "provisional"
              ? "bg-amber-900/30 text-amber-400 border border-amber-900/50"
              : dim.status === "TBD"
              ? "bg-zinc-800 text-zinc-500 border border-zinc-700"
              : dim.status === "calculated"
              ? "bg-green-900/30 text-green-400 border border-green-900/50"
              : "bg-blue-900/30 text-blue-400 border border-blue-900/50"
          }`}>
            {dim.status}
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function Inspector({ selectedId }: Props) {
  const component = selectedId ? TURBINE_COMPONENTS[selectedId] : null;

  return (
    <div className="flex flex-col h-full">
      <div className="px-2 py-1.5 border-b border-zinc-800 bg-zinc-900/50 shrink-0">
        <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
          component inspector
        </span>
      </div>

      <div className="flex-1 overflow-y-auto p-2 space-y-3">
        {!component ? (
          <div className="flex flex-col items-center justify-center h-full text-zinc-500">
            <span className="text-[10px] font-mono uppercase tracking-wider mb-1">
              no component selected
            </span>
            <span className="text-xs">select a component from the assembly explorer</span>
          </div>
        ) : (
          <div className="space-y-3">
            <div>
              <span className="block text-[10px] font-mono text-zinc-500 uppercase">name</span>
              <span className="text-sm font-mono text-white">{component.name}</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <span className="block text-[10px] font-mono text-zinc-500 uppercase">id</span>
                <span className="text-[11px] font-mono text-zinc-300 truncate">
                  {component.id}
                </span>
              </div>
              <div>
                <span className="block text-[10px] font-mono text-zinc-500 uppercase">category</span>
                <span className="text-[11px] font-mono text-zinc-300 capitalize">
                  {component.category}
                </span>
              </div>
            </div>

            <div>
              <span className="block text-[10px] font-mono text-zinc-500 uppercase">parent component</span>
              <span className="text-[11px] font-mono text-zinc-300">
                {component.parentId ?? "none (root assembly)"}
              </span>
            </div>

            <div>
              <span className="block text-[10px] font-mono text-zinc-500 uppercase">dimensions (mm)</span>
              {renderDimensions(component)}
            </div>

            <div>
              <span className="block text-[10px] font-mono text-zinc-500 uppercase">material</span>
              <span className="text-[11px] font-mono text-zinc-300">
                {component.material === "TBD" ? "TBD" : component.material}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <span className="block text-[10px] font-mono text-zinc-500 uppercase">quantity</span>
                <span className="text-[11px] font-mono text-zinc-300">{component.quantity}</span>
              </div>
              <div>
                <span className="block text-[10px] font-mono text-zinc-500 uppercase">mass</span>
                <span className="text-[11px] font-mono text-zinc-300">
                  {component.mass?.value != null
                    ? `${component.mass.value} ${component.mass.unit}`
                    : "TBD"}
                </span>
              </div>
            </div>

            <div>
              <span className="block text-[10px] font-mono text-zinc-500 uppercase">function</span>
              <span className="text-[11px] font-mono text-zinc-300">
                {component.function || "TBD"}
              </span>
            </div>

            <div>
              <span className="block text-[10px] font-mono text-zinc-500 uppercase">specifications</span>
              <div className="space-y-1 text-[11px] font-mono">
                {Object.entries(component.specifications).length === 0 ? (
                  <span className="text-zinc-500">none recorded</span>
                ) : (
                  Object.entries(component.specifications).map(([key, val]) => (
                    <div key={key} className="flex justify-between">
                      <span className="text-zinc-400">{key}</span>
                      <span className="text-zinc-300">{formatValue(val)}</span>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div>
              <span className="block text-[10px] font-mono text-zinc-500 uppercase">connections</span>
              <div className="flex flex-wrap gap-1 text-[11px] font-mono">
                {component.connections.length === 0 ? (
                  <span className="text-zinc-500">none</span>
                ) : (
                  component.connections.map((cid) => (
                    <span
                      key={cid}
                      className="px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-400 border border-zinc-700"
                    >
                      {cid}
                    </span>
                  ))
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="px-2 py-1.5 border-t border-zinc-800 bg-zinc-900/50 shrink-0">
        <span className="text-[10px] font-mono text-zinc-500">
          source: phase 1 engineering database (src/data/turbine.ts)
        </span>
      </div>
    </div>
  );
}
