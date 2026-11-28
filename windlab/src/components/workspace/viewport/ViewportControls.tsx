"use client";

import { useViewportStore } from "./useViewportStore";

type ViewportControlsProps = {
  selectedId: string | null;
};

export default function ViewportControls({
  selectedId,
}: ViewportControlsProps) {
  const {
    rotorRunning,
    rotorSpeed,
    setRotorRunning,
    setRotorSpeed,
    resetCamera,
    explodeMode,
    toggleExplodeMode,
    setExplodeAmount,
    explodeAmount,
    cutawayMode,
    toggleCutawayMode,
    isolatedId,
    isolateComponent,
    restoreAll,
    showAll,
  } = useViewportStore();

  const canIsolate = selectedId !== null;

  return (
    <div className="absolute bottom-4 left-4 z-10 flex flex-col gap-1.5 bg-zinc-900/90 border border-zinc-800 p-2 rounded backdrop-blur text-[10px] font-mono">
      {/* Rotor animation (visual demo) */}
      <div className="flex flex-col gap-1">
        <span className="text-green-400 font-bold uppercase tracking-wider">
          rotor (visual demo)
        </span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setRotorRunning(!rotorRunning)}
            className={`flex items-center gap-1 px-2 py-1 rounded border ${
              rotorRunning
                ? "bg-green-900/30 text-green-400 border-green-500/50"
                : "bg-zinc-800 text-zinc-400 border-zinc-700"
            } hover:bg-zinc-700 transition-colors`}
          >
            {rotorRunning ? "■ stop" : "▶ start"}
          </button>
          <div className="flex items-center gap-1">
            <span className="text-zinc-500">speed</span>
            <input
              type="range"
              min="0"
              max="60"
              step="5"
              value={rotorSpeed}
              onChange={(e) =>
                setRotorSpeed(parseInt(e.target.value, 10))
              }
              className="w-24 h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-green-500"
            />
            <span className="text-zinc-500 w-10 text-right">
              {rotorSpeed}°/s
            </span>
          </div>
        </div>
      </div>

      <div className="h-px bg-zinc-800/30 my-1" />

      {/* Assembly mode */}
      <div className="flex flex-col gap-1">
        <span className="text-zinc-400 font-bold uppercase tracking-wider">
          assembly
        </span>
        <button
          onClick={toggleExplodeMode}
          className={`flex items-center justify-between px-2 py-1.5 rounded border ${
            explodeMode
              ? "bg-green-900/30 text-green-400 border-green-500/50"
              : "bg-zinc-800 text-zinc-300 border-zinc-700/50 hover:bg-zinc-700"
          } transition-colors`}
        >
          <span>exploded view</span>
          <span className="text-[9px]">
            {explodeMode ? "on" : "off"}
          </span>
        </button>
        {explodeMode && (
          <div className="flex items-center gap-2 pt-1">
            <span className="text-zinc-500 w-16">explode</span>
            <input
              type="range"
              min="0"
              max="100"
              step="5"
              value={explodeMode ? Math.round(explodeAmount * 100) : 0}
              onChange={(e) => setExplodeAmount(parseInt(e.target.value, 10) / 100)}
              className="w-24 h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-green-500"
            />
            <span className="text-zinc-500 w-12 text-right">
              {Math.round(explodeAmount * 100)}%
            </span>
          </div>
        )}
      </div>

      <div className="h-px bg-zinc-800/30 my-1" />

      {/* Cutaway mode */}
      <div className="flex flex-col gap-1">
        <span className="text-zinc-400 font-bold uppercase tracking-wider">
          inspection
        </span>
        <button
          onClick={toggleCutawayMode}
          className={`flex items-center justify-between px-2 py-1.5 rounded border ${
            cutawayMode
              ? "bg-green-900/30 text-green-400 border-green-500/50"
              : "bg-zinc-800 text-zinc-300 border-zinc-700/50 hover:bg-zinc-700"
          } transition-colors`}
        >
          <span>nacelle cutaway</span>
          <span className="text-[9px]">{cutawayMode ? "on" : "off"}</span>
        </button>
      </div>

      <div className="h-px bg-zinc-800/30 my-1" />

      {/* Component isolation */}
      <div className="flex flex-col gap-1">
        <span className="text-zinc-400 font-bold uppercase tracking-wider">
          isolation
        </span>
        <button
          onClick={() =>
            isolateComponent(canIsolate ? selectedId : null)
          }
          disabled={!canIsolate}
          className={`flex items-center justify-between px-2 py-1.5 rounded border ${
            isolatedId !== null
              ? "bg-green-900/30 text-green-400 border-green-500/50"
              : "bg-zinc-800 text-zinc-500 border-zinc-700/50"
            } hover:bg-zinc-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed`}
          title="Isolate selected component"
        >
          <span>isolate selected</span>
          <span className="text-[9px]">
            {isolatedId !== null ? "on" : "off"}
          </span>
        </button>
        <button
          onClick={restoreAll}
          className="flex w-full items-center justify-between px-2 py-1.5 rounded border bg-zinc-800 text-zinc-300 border-zinc-700 hover:bg-zinc-700 transition-colors"
          title="Restore all components"
        >
          <span>restore all</span>
          <span className="text-[9px]">reset</span>
        </button>
        <button
          onClick={showAll}
          className="flex w-full items-center justify-between px-2 py-1.5 rounded border bg-zinc-800 text-zinc-300 border-zinc-700 hover:bg-zinc-700 transition-colors"
          title="Show all hidden components"
        >
          <span>show all</span>
          <span className="text-[9px]">visibility</span>
        </button>
      </div>

      <div className="h-px bg-zinc-800/30 my-1" />

      <button
        onClick={resetCamera}
        className="flex items-center gap-1 px-2 py-1.5 rounded border bg-zinc-800 text-zinc-300 border-zinc-700 hover:bg-zinc-700 transition-colors"
        title="Reset camera"
      >
        ↻ view
      </button>

      <div className="text-[9px] text-zinc-500 mt-1">
        conceptual model — phase 4 • not engineering-validated
      </div>
    </div>
  );
}
