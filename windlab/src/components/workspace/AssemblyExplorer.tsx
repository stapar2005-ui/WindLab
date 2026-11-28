"use client";

import { useState } from "react";
import {
  TURBINE_COMPONENTS,
  TURBINE_ROOT_ID,
} from "@/data/turbine";
import type { Component } from "@/types/turbine";

type Props = {
  selectedId: string | null;
  onSelect: (id: string | null) => void;
};

const CATEGORY_ICONS: Record<string, string> = {
  assembly: "●",
  structural: "■",
  rotor: "◆",
  blade: "▲",
  electrical: "⚡",
};

function buildChildren(parentId: string | null): Component[] {
  return Object.values(TURBINE_COMPONENTS).filter(
    (c) => c.parentId === parentId
  );
}

type TreeNodeProps = {
  component: Component;
  depth: number;
  selectedId: string | null;
  onSelect: (id: string | null) => void;
};

function TreeNode({
  component,
  depth,
  selectedId,
  onSelect,
}: TreeNodeProps) {
  const children = buildChildren(component.id);
  const [expanded, setExpanded] = useState(children.length > 0);

  return (
    <div className="flex flex-col">
      <div
        onClick={(e) => {
          e.stopPropagation();
          onSelect(component.id);
        }}
        className={`flex items-center gap-2 px-3 py-1.5 rounded select-none transition-colors ${
          children.length > 0
            ? "cursor-pointer hover:bg-zinc-800/60"
            : "cursor-default"
        } ${component.id === "turbine-assembly"
          ? "bg-zinc-800/30 border border-zinc-700/50"
          : ""
        }`}
      >
        {children.length > 0 ? (
          <button
            onClick={(e) => {
              e.stopPropagation();
              setExpanded(!expanded);
            }}
            className="flex items-center gap-1 p-1 rounded hover:bg-zinc-700 transition-colors"
            aria-label="toggle children"
          >
            {expanded ? (
              <span className="text-[10px] text-green-400">▾</span>
            ) : (
              <span className="text-[10px] text-zinc-600">▸</span>
            )}
          </button>
        ) : (
          <span className="w-4 text-[10px] text-zinc-600">─</span>
        )}
        <span className="text-[10px] text-zinc-400">
          {CATEGORY_ICONS[component.category] ?? "•"}
        </span>
        <span className="text-sm font-mono text-zinc-200 truncate min-w-[80px]">
          {component.name}
        </span>
        <span className="ml-auto text-[10px] font-bold px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-400 border border-zinc-700">
          {component.category}
        </span>
        {component.id === selectedId && (
          <span className="text-[10px] text-green-400 font-bold">● sel</span>
        )}
      </div>
      {expanded && children.length > 0 && (
        <div className="ml-4 border-l border-zinc-800/50 pl-2 space-y-0.5">
          {children.map((child) => (
            <TreeNode
              key={child.id}
              component={child}
              depth={depth + 1}
              selectedId={selectedId}
              onSelect={onSelect}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function AssemblyExplorer({
  selectedId,
  onSelect,
}: Props) {
  return (
    <div className="flex flex-col h-full">
      <div className="px-2 py-1.5 border-b border-zinc-800 bg-zinc-900/50 shrink-0">
        <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
          assembly explorer
        </span>
      </div>
      <div className="flex-1 overflow-y-auto p-1">
        <TreeNode
          component={TURBINE_COMPONENTS[TURBINE_ROOT_ID]}
          depth={0}
          selectedId={selectedId}
          onSelect={onSelect}
        />
      </div>
      <div className="px-2 py-1 border-t border-zinc-800 bg-zinc-900/50 shrink-0">
        <span className="text-[10px] font-mono text-zinc-500">
          {Object.keys(TURBINE_COMPONENTS).length} components
        </span>
      </div>
    </div>
  );
}
