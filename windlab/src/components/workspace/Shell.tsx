"use client";

import AssemblyExplorer from "./AssemblyExplorer";
import Viewport from "./Viewport";
import Inspector from "./Inspector";
import WorkspaceTabs from "./WorkspaceTabs";
import DrawingCanvas from "./drawings/DrawingCanvas";
import ElectricalCanvas from "./electrical/ElectricalCanvas";
import ElectricalComponentPanel from "./electrical/ElectricalComponentPanel";

type ShellProps = {
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  activeTab: string;
  onTabChange: (tab: string) => void;
};

export default function Shell({
  selectedId,
  onSelect,
  activeTab,
  onTabChange,
}: ShellProps) {
  return (
    <div className="flex flex-col h-screen bg-zinc-900 text-zinc-200 overflow-hidden">
      {/* Top navigation */}
      <header className="flex items-center justify-between px-4 py-2 bg-zinc-950 border-b border-zinc-800 shrink-0">
        <div className="flex items-center gap-3">
          <span className="font-mono text-sm font-bold text-green-400 tracking-wider">
            WINDLAB
          </span>
          <span className="text-xs text-zinc-500 font-mono">engineering workspace</span>
        </div>

        <div className="flex items-center gap-6 text-xs font-mono">
          <div className="flex items-center gap-1 px-2 py-1 rounded bg-zinc-800 border border-zinc-700">
            <span className="text-zinc-400">project:</span>
            <span className="text-green-300">wind-lab-01</span>
          </div>
          <div className="flex items-center gap-1 px-2 py-1 rounded bg-zinc-800 border border-zinc-700">
            <span className="text-zinc-400">units:</span>
            <span className="text-green-300">mm</span>
          </div>
        </div>
      </header>

      {/* Main workspace */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left panel — Assembly Explorer */}
        <aside className="w-72 shrink-0 border-r border-zinc-800 bg-zinc-950 flex flex-col">
          <AssemblyExplorer
            selectedId={selectedId}
            onSelect={onSelect}
          />
        </aside>

        {/* Center panel — 3D Viewport, Drawings, or Electrical */}
        <main className="flex-1 flex flex-col min-w-0 bg-zinc-900 relative">
          {activeTab === "drawings" ? (
            <DrawingCanvas
              selectedId={selectedId}
              onSelect={onSelect}
            />
          ) : activeTab === "electrical" ? (
            <ElectricalCanvas
              selectedId={selectedId}
              onSelect={onSelect}
            />
          ) : (
            <Viewport
              selectedId={selectedId}
              onSelect={onSelect}
            />
          )}
        </main>

        {/* Right panel — Component Inspector or Electrical Component Panel */}
        <aside className="w-80 shrink-0 border-l border-zinc-800 bg-zinc-950 flex flex-col">
          {activeTab === "electrical" ? (
            <ElectricalComponentPanel selectedId={selectedId} />
          ) : (
            <Inspector selectedId={selectedId} />
          )}
        </aside>
      </div>

      {/* Bottom workspace tabs */}
      <WorkspaceTabs
        activeTab={activeTab}
        onTabChange={onTabChange}
      />
    </div>
  );
}
