"use client";

import { visualMmToMeters, VISUAL_ASSUMPTIONS } from "./VisualConfig";

type GeneratorVisualProps = {
  /** Component ID from Phase 1 database ('generator'). */
  componentId: string;
  /** Whether this generator is currently selected. */
  selected: boolean;
  /** Callback when this generator is clicked in the 3D view. */
  onSelect: (id: string) => void;
  /** Whether this component is hidden. */
  hidden: boolean;
  position?: [number, number, number];
  rotation?: [number, number, number];
  /** Explode offset in meters (applied when explode mode is active). */
  explodeOffset?: [number, number, number];
  /** Whether this component is isolated (others faded). */
  isolated: boolean;
};

export default function GeneratorVisual({
  componentId,
  selected,
  onSelect,
  hidden,
  position = [0, 0, 0] as [number, number, number],
  rotation = [0, 0, 0] as [number, number, number],
  explodeOffset,
  isolated = false,
}: GeneratorVisualProps) {
  const length = visualMmToMeters(VISUAL_ASSUMPTIONS.generatorLengthMm);
  const diameter = visualMmToMeters(VISUAL_ASSUMPTIONS.generatorDiameterMm);

  const finalPosition = explodeOffset
    ? ([
        position[0] + explodeOffset[0],
        position[1] + explodeOffset[1],
        position[2] + explodeOffset[2],
      ] as [number, number, number])
    : position;

  const materialOpacity = isolated ? 1 : 0.35;

  return (
    <group visible={!hidden} position={finalPosition} rotation={rotation}>
      <mesh
        onClick={(e) => {
          e.stopPropagation();
          onSelect(componentId);
        }}
        userData={{ componentId }}
      >
        <cylinderGeometry
          args={[diameter / 2, diameter / 2, length, 16]}
        />
        <meshStandardMaterial
          color={selected ? 0x4ade80 : 0x6b7280}
          emissive={selected ? 0x004400 : 0x000000}
          emissiveIntensity={selected ? 0.5 : 0}
          roughness={0.3}
          metalness={0.6}
          transparent={!isolated}
          opacity={materialOpacity}
        />
      </mesh>
    </group>
  );
}
