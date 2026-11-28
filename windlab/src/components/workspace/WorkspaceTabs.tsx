"use client";

type Tab = { id: string; label: string; status: "active" | "planned" };

const TABS: Tab[] = [
  { id: "assembly", label: "Assembly", status: "active" },
  { id: "drawings", label: "Drawings", status: "active" },
  { id: "electrical", label: "Electrical", status: "active" },
  { id: "bom", label: "BOM", status: "planned" },
];

type Props = {
  activeTab: string;
  onTabChange: (tab: string) => void;
};

export default function WorkspaceTabs({
  activeTab,
  onTabChange,
}: Props) {
  return (
    <div className="flex flex-col shrink-0 bg-zinc-950 border-t border-zinc-800">
      <div className="flex gap-0 border-b border-zinc-800 overflow-x-auto">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 text-[11px] font-mono uppercase tracking-wider transition-colors border-b-2 ${
              activeTab === tab.id
                ? "border-green-500 text-green-400 bg-zinc-900"
                : "border-transparent text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900/50"
            }`}
          >
            {tab.label}
            {tab.status === "planned" && (
              <span className="text-[9px] text-zinc-600 bg-zinc-800/50 px-1 py-0.5 rounded border border-zinc-700">
                phase 3+
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="h-full overflow-y-auto p-2">
        {activeTab === "assembly" ? (
          <div className="text-[10px] font-mono text-zinc-500">
            assembly panel — use the assembly explorer and component inspector above
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-zinc-600">
            <span className="text-[10px] font-mono uppercase tracking-widest mb-1">
              {TABS.find((t) => t.id === activeTab)?.label}
            </span>
            <span className="text-xs font-mono">
              implementation planned for a later phase — no data fabricated
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
