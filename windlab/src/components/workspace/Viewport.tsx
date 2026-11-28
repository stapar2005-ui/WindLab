"use client";

import { Canvas } from "@react-three/fiber";
import TurbineScene from "./viewport/TurbineScene";
import ViewportControls from "./viewport/ViewportControls";

type ViewportProps = {
  selectedId: string | null;
  onSelect: (id: string) => void;
};

export default function Viewport({
  selectedId,
  onSelect,
}: ViewportProps) {
  return (
    <div className="flex flex-col h-full w-full min-w-0 bg-zinc-950 relative overflow-hidden">
      <Canvas
        shadows
        camera={{ position: [0.6, 0.5, 0.9], fov: 45 }}
        className="w-full h-full"
      >
        <TurbineScene selectedId={selectedId} onSelect={onSelect} />
      </Canvas>

      <ViewportControls selectedId={selectedId} />

      <div className="absolute bottom-4 right-4 z-10 text-[9px] text-zinc-500 font-mono">
        conceptual 3d model — phase 4 • not engineering-validated
      </div>
    </div>
  );
}
