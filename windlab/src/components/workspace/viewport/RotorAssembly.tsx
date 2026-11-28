"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useViewportStore } from "./useViewportStore";
import Blade from "./Blade";
import Hub from "./Hub";

type RotorAssemblyProps = {
  /** Component ID from Phase 1 database ('rotor'). */
  componentId: string;
  /** Whether this rotor assembly is currently selected. */
  selected: boolean;
  /** Callback when this rotor is clicked in the 3D view. */
  onSelect: (id: string) => void;
  /** Whether this component is hidden. */
  hidden: boolean;
  position?: [number, number, number];
  /** Explode offset in meters (applied when explode mode is active). */
  explodeOffset?: [number, number, number];
  /** Whether this component is isolated (others faded). */
  isolated: boolean;
};

export default function RotorAssembly({
  componentId,
  selected,
  onSelect,
  hidden,
  position = [0, 0, 0] as [number, number, number],
  explodeOffset,
  isolated = false,
}: RotorAssemblyProps) {
  const { rotorRunning, rotorSpeed } = useViewportStore();
  const bladeIds = ["blade-1", "blade-2", "blade-3"];
  const groupRef = useRef<THREE.Group>(null);

  // Frame-rate-independent rotor rotation around the vertical Y axis.
  useFrame((state, delta) => {
    if (rotorRunning && groupRef.current) {
      const speedRadiansPerSecond = (rotorSpeed * Math.PI) / 180;
      groupRef.current.rotation.y += speedRadiansPerSecond * delta;
    }
  });

  const finalPosition = explodeOffset
    ? ([
        position[0] + explodeOffset[0],
        position[1] + explodeOffset[1],
        position[2] + explodeOffset[2],
      ] as [number, number, number])
    : position;

  // When exploded, blades move outward radially from the hub.
  const bladeExplodeOffset = explodeOffset
    ? ([
        explodeOffset[0] * 1.5,
        explodeOffset[1],
        explodeOffset[2] * 1.5,
      ] as [number, number, number])
    : undefined;

  return (
    <group
      ref={groupRef}
      visible={!hidden}
      position={finalPosition}
      userData={{ componentId }}
    >
      <Hub
        componentId="hub"
        selected={selected && componentId === "hub"}
        onSelect={onSelect}
        hidden={hidden}
        explodeOffset={explodeOffset ? [0, explodeOffset[1] * 0.5, 0] as [number, number, number] : undefined}
        isolated={isolated}
      />
      {bladeIds.map((bladeId, index) => (
        <Blade
          key={bladeId}
          componentId={bladeId}
          selected={selected && componentId === bladeId}
          onSelect={onSelect}
          hidden={hidden}
          index={index}
          explodeOffset={bladeExplodeOffset}
          isolated={isolated}
        />
      ))}
    </group>
  );
}
