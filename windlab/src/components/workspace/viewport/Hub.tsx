"use client";

import { visualMmToMeters, VISUAL_ASSUMPTIONS } from "./VisualConfig";

type HubProps = {
  /** Component ID from Phase 1 database ('hub'). */
  componentId: string;
  /** Whether this hub is currently selected. */
  selected: boolean;
  /** Callback when this hub is clicked in the 3D view. */
  onSelect: (id: string) => void;
  /** Whether this component is hidden. */
  hidden: boolean;
  /** Explode offset in meters (applied when explode mode is active). */
  explodeOffset?: [number, number, number];
  /** Whether this component is isolated (others faded). */
  isolated: boolean;
};

export default function Hub({
  componentId,
  selected,
  onSelect,
  hidden,
  explodeOffset,
  isolated = false,
}: HubProps) {
  const hubDiameter = visualMmToMeters(VISUAL_ASSUMPTIONS.hubDiameterMm);
  const hubHeight = visualMmToMeters(VISUAL_ASSUMPTIONS.hubHeightMm);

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
        <cylinderGeometry
          args={[hubDiameter / 2, hubDiameter / 2, hubHeight, 16]}
        />
        <meshStandardMaterial
          color={selected ? 0x4ade80 : 0x4b5563}
          emissive={selected ? 0x004400 : 0x000000}
          emissiveIntensity={selected ? 0.5 : 0}
          roughness={0.4}
          metalness={0.25}
          transparent={!isolated}
          opacity={materialOpacity}
        />
      </mesh>
    </group>
  );
}
