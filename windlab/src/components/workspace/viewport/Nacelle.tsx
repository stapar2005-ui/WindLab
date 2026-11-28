"use client";

import { visualMmToMeters, VISUAL_ASSUMPTIONS } from "./VisualConfig";
import type { ReactNode } from "react";

type NacelleProps = {
  /** Component ID from Phase 1 database ('nacelle'). */
  componentId: string;
  /** Whether this nacelle is currently selected. */
  selected: boolean;
  /** Callback when this nacelle is clicked in the 3D view. */
  onSelect: (id: string) => void;
  /** Whether this component is hidden. */
  hidden: boolean;
  position?: [number, number, number];
  /** Explode offset in meters (applied when explode mode is active). */
  explodeOffset?: [number, number, number];
  /** Whether this component is isolated (others faded). */
  isolated: boolean;
  /** Whether cutaway mode is active (reveals internal generator). */
  cutaway: boolean;
  /** Optional child elements (e.g. GeneratorVisual). */
  children?: ReactNode;
};

export default function Nacelle({
  componentId,
  selected,
  onSelect,
  hidden,
  position = [0, 0, 0] as [number, number, number],
  explodeOffset,
  isolated = false,
  cutaway = false,
  children,
}: NacelleProps) {
  const length = visualMmToMeters(VISUAL_ASSUMPTIONS.nacelleLengthMm);
  const size = visualMmToMeters(VISUAL_ASSUMPTIONS.nacelleSizeMm);

  const finalPosition = explodeOffset
    ? ([
        position[0] + explodeOffset[0],
        position[1] + explodeOffset[1],
        position[2] + explodeOffset[2],
      ] as [number, number, number])
    : position;

  const materialOpacity = isolated ? 1 : 0.35;

  return (
    <group visible={!hidden} position={finalPosition}>
      <mesh
        onClick={(e) => {
          e.stopPropagation();
          onSelect(componentId);
        }}
        userData={{ componentId }}
      >
        <boxGeometry args={[length, size, size]} />
        <meshStandardMaterial
          color={selected ? 0x4ade80 : 0x374151}
          emissive={selected ? 0x004400 : 0x000000}
          emissiveIntensity={selected ? 0.5 : 0}
          roughness={0.4}
          metalness={0.2}
          transparent={cutaway || !isolated}
          opacity={cutaway ? 0.35 : materialOpacity}
        />
      </mesh>
      {children}
    </group>
  );
}
