"use client";

type DrawingControlsProps = {
  view: string;
  setView: React.Dispatch<React.SetStateAction<string>>;
  showDimensions: boolean;
  setShowDimensions: (show: boolean) => void;
  showLabels: boolean;
  setShowLabels: (show: boolean) => void;
  scale: number;
  setScale: React.Dispatch<React.SetStateAction<number>>;
  onPrint: () => void;
};

const VIEWS = [
  { id: "front", label: "Front" },
  { id: "side", label: "Side" },
  { id: "top", label: "Top" },
  { id: "bottom", label: "Bottom" },
  { id: "isometric", label: "Isometric" },
];

export default function DrawingControls({
  view,
  setView,
  showDimensions,
  setShowDimensions,
  showLabels,
  setShowLabels,
  scale,
  setScale,
  onPrint,
}: DrawingControlsProps) {
  return (
    <div className="px-2 py-1.5 border-b border-zinc-800 bg-zinc-900/50 shrink-0 flex flex-wrap items-center gap-3">
      <div className="flex flex-col gap-1">
        <span className="text-[10px] font-mono text-zinc-500 uppercase">view</span>
        <div className="flex gap-1">
          {VIEWS.map((v) => (
            <button
              key={v.id}
              onClick={() => setView(v.id)}
              className={`px-2 py-1 rounded text-[10px] font-mono border ${
                view === v.id
                  ? "bg-green-900/30 text-green-400 border-green-500/50"
                  : "bg-zinc-800 text-zinc-400 border-zinc-700 hover:bg-zinc-700"
              } transition-colors`}
            >
              {v.label}
            </button>
          ))}
        </div>
      </div>

      <div className="h-4 bg-zinc-800/30 w-px" />

      <div className="flex flex-col gap-1 items-center">
        <span className="text-[10px] font-mono text-zinc-500 uppercase">dimensions</span>
        <button
          onClick={() => setShowDimensions(!showDimensions)}
          className={`px-2 py-1 rounded text-[10px] font-mono border ${
            showDimensions
              ? "bg-green-900/30 text-green-400 border-green-500/50"
              : "bg-zinc-800 text-zinc-400 border-zinc-700 hover:bg-zinc-700"
          } transition-colors`}
        >
          {showDimensions ? "on" : "off"}
        </button>
      </div>

      <div className="h-4 bg-zinc-800/30 w-px" />

      <div className="flex flex-col gap-1 items-center">
        <span className="text-[10px] font-mono text-zinc-500 uppercase">labels</span>
        <button
          onClick={() => setShowLabels(!showLabels)}
          className={`px-2 py-1 rounded text-[10px] font-mono border ${
            showLabels
              ? "bg-green-900/30 text-green-400 border-green-500/50"
              : "bg-zinc-800 text-zinc-400 border-zinc-700 hover:bg-zinc-700"
          } transition-colors`}
        >
          {showLabels ? "on" : "off"}
        </button>
      </div>

      <div className="h-4 bg-zinc-800/30 w-px" />

      <div className="flex flex-col gap-1 items-center">
        <span className="text-[10px] font-mono text-zinc-500 uppercase">scale</span>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setScale((s) => Math.max(0.5, s - 0.25))}
            className="px-1.5 py-1 rounded text-[10px] font-mono border bg-zinc-800 text-zinc-400 border-zinc-700 hover:bg-zinc-700"
          >
            −
          </button>
          <span className="text-zinc-300 w-12 text-right">{scale}x</span>
          <button
            onClick={() => setScale((s) => Math.min(2, s + 0.25))}
            className="px-1.5 py-1 rounded text-[10px] font-mono border bg-zinc-800 text-zinc-400 border-zinc-700 hover:bg-zinc-700"
          >
            +
          </button>
        </div>
      </div>

      <div className="h-4 bg-zinc-800/30 w-px" />

      <button
        onClick={onPrint}
        className="px-2 py-1 rounded text-[10px] font-mono border bg-zinc-800 text-zinc-300 border-zinc-700 hover:bg-zinc-700 transition-colors"
        title="Print drawing"
      >
        print
      </button>
    </div>
  );
}
