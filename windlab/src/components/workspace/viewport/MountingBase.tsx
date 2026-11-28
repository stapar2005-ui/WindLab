"use client";

import { visualMmToMeters, VISUAL_ASSUMPTIONS } from "./VisualConfig";

type MountingBaseProps = {
  /** Component ID from Phase 1 database ('foundation'). */
  componentId: string;
  /** Whether this base is currently selected. */
  selected: boolean;
  /** Callback when this base is clicked in the 3D view. */
  onSelect: (id: string) => void;
  /** Whether this component is hidden. */
  hidden: boolean;
  /** Explode offset in meters (applied when explode mode is active). */
  explodeOffset?: [number, number, number];
  /** Whether this component is isolated (others faded). */
  isolated: boolean;
};

export default function MountingBase({
  componentId,
  selected,
  onSelect,
  hidden,
  explodeOffset,
  isolated = false,
}: MountingBaseProps) {
  const size = visualMmToMeters(VISUAL_ASSUMPTIONS.baseSizeMm);
  const height = visualMmToMeters(VISUAL_ASSUMPTIONS.baseHeightMm);

  const position = explodeOffset ? explodeOffset : [0, 0, 0] as [number, number, number];

  const materialOpacity = isolated ? 1 : 0.35;

  return (
    <group visible={!hidden} position={position}>
      <mesh
        onClick={(e) => {
          e.stopPropagation();
          onSelect(componentId);
        }}
        userData={{ componentId }}
      >
        <boxGeometry args={[size, height, size]} />
        <meshStandardMaterial
          color={selected ? 0x4ade80 : 0x111827}
          emissive={selected ? 0x004400 : 0x000000}
          emissiveIntensity={selected ? 0.5 : 0}
          roughness={0.55}
          metalness={0.05}
          transparent={!isolated}
          opacity={materialOpacity}
        />
      </mesh>
    </group>
  );
}
