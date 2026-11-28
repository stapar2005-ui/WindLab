"use client";

import { visualMmToMeters, VISUAL_ASSUMPTIONS } from "./VisualConfig";

type BladeProps = {
  /** Component ID from Phase 1 database (e.g. 'blade-1'). */
  componentId: string;
  /** Whether this blade is currently selected. */
  selected: boolean;
  /** Callback when this blade is clicked in the 3D view. */
  onSelect: (id: string) => void;
  /** Whether this component is hidden. */
  hidden: boolean;
  /** Index 0-2, used to position the blade around the hub. */
  index: number;
  /** Explode offset in meters (applied when explode mode is active). */
  explodeOffset?: [number, number, number];
  /** Whether this component is isolated (others faded). */
  isolated: boolean;
};

export default function Blade({
  componentId,
  selected,
  onSelect,
  hidden,
  index,
  explodeOffset,
  isolated = false,
}: BladeProps) {
  const bladeLength = visualMmToMeters(VISUAL_ASSUMPTIONS.bladeLengthMm);
  const bladeChord = visualMmToMeters(VISUAL_ASSUMPTIONS.bladeChordMm);
  const bladeThickness = visualMmToMeters(VISUAL_ASSUMPTIONS.bladeThicknessMm);

  // Angle offset for this blade (0, 120, 240 degrees) in radians.
  const angle = (index * 2 * Math.PI) / 3;

  const basePosition: [number, number, number] = [
    Math.cos(angle) * bladeLength * 0.35,
    0,
    Math.sin(angle) * bladeLength * 0.35,
  ];

  const position = explodeOffset
    ? ([
        basePosition[0] + explodeOffset[0],
        basePosition[1] + explodeOffset[1],
        basePosition[2] + explodeOffset[2],
      ] as [number, number, number])
    : basePosition;

  const materialOpacity = isolated ? 1 : 0.35;

  return (
    <group visible={!hidden} position={position} rotation={[0, angle, 0]}>
      <mesh
        onClick={(e) => {
          e.stopPropagation();
          onSelect(componentId);
        }}
        userData={{ componentId }}
      >
        <boxGeometry
          args={[
            bladeLength * 0.7, // length along blade axis
            bladeChord,        // chord width
            bladeThickness,    // thickness
          ]}
        />
        <meshStandardMaterial
          color={selected ? 0x4ade80 : 0x2d3436}
          emissive={selected ? 0x004400 : 0x000000}
          emissiveIntensity={selected ? 0.5 : 0}
          roughness={0.45}
          metalness={0.15}
          transparent={!isolated}
          opacity={materialOpacity}
        />
      </mesh>
    </group>
  );
}
