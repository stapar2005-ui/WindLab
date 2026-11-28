"use client";

import { visualMmToMeters, VISUAL_ASSUMPTIONS } from "./VisualConfig";
import { useViewportStore } from "./useViewportStore";
import MountingBase from "./MountingBase";
import Tower from "./Tower";
import Nacelle from "./Nacelle";
import GeneratorVisual from "./GeneratorVisual";
import RotorAssembly from "./RotorAssembly";

type TurbineModelProps = {
  /** Currently selected component ID from the shared workspace state. */
  selectedId: string | null;
  /** Callback when a 3D object is clicked. Updates shared selection state. */
  onSelect: (id: string) => void;
};

export default function TurbineModel({
  selectedId,
  onSelect,
}: TurbineModelProps) {
  const {
    explodeMode,
    explodeAmount,
    cutawayMode,
    isolatedId,
  } = useViewportStore();

  const baseHeight = visualMmToMeters(VISUAL_ASSUMPTIONS.baseHeightMm);
  const towerHeight = visualMmToMeters(VISUAL_ASSUMPTIONS.towerHeightMm);
  const nacelleSize = visualMmToMeters(VISUAL_ASSUMPTIONS.nacelleSizeMm);
  const nacelleLength = visualMmToMeters(VISUAL_ASSUMPTIONS.nacelleLengthMm);

  const nacelleY = baseHeight + towerHeight;
  const rotorY = nacelleY + nacelleSize * 0.5 + 0.01;

  const selected = (id: string) => selectedId === id;
  const isolated = (id: string) => isolatedId !== null && isolatedId !== id;

  // Compute explode offsets in meters based on explodeAmount (0 to 1).
  // These are visual-only offsets, not engineering dimensions.
  const e = explodeMode ? explodeAmount : 0;
  const baseOffset: [number, number, number] = [0, -e * 0.04, 0];
  const towerOffset: [number, number, number] = [0, -e * 0.06, 0];
  const nacelleOffset: [number, number, number] = [0, e * 0.09, 0];
  const generatorOffset: [number, number, number] = [e * 0.07, 0, 0];
  const rotorOffset: [number, number, number] = [0, e * 0.11, 0];

  return (
    <group>
      {/* Mounting base / foundation — stationary */}
      <MountingBase
        componentId="foundation"
        selected={selected("foundation")}
        onSelect={onSelect}
        hidden={false}
        explodeOffset={baseOffset}
        isolated={isolated("foundation")}
      />

      {/* Tower — stationary, mounted on base */}
      <Tower
        componentId="tower"
        selected={selected("tower")}
        onSelect={onSelect}
        hidden={false}
        position={[0, baseHeight + towerHeight / 2, 0]}
        explodeOffset={towerOffset}
        isolated={isolated("tower")}
      />

      {/* Nacelle — stationary, on top of tower */}
      <Nacelle
        componentId="nacelle"
        selected={selected("nacelle")}
        onSelect={onSelect}
        hidden={false}
        position={[0, nacelleY, 0]}
        explodeOffset={nacelleOffset}
        isolated={isolated("nacelle")}
        cutaway={cutawayMode}
      >

        {/* Generator visual — stationary, inside nacelle */}
        <GeneratorVisual
          componentId="generator"
          selected={selected("generator")}
          onSelect={onSelect}
          hidden={false}
          position={[0, 0, -nacelleLength * 0.25]}
          rotation={[0, 0, Math.PI / 2]}
          explodeOffset={generatorOffset}
          isolated={isolated("generator")}
        />
      </Nacelle>

      {/* Rotor assembly — ROTATES independently around Y axis.
          Positioned at the top of the nacelle but NOT parented under it,
          so rotor rotation does not affect the nacelle, tower, or base. */}
      <RotorAssembly
        componentId="rotor"
        selected={selected("rotor")}
        onSelect={onSelect}
        hidden={false}
        position={[0, rotorY, 0]}
        explodeOffset={rotorOffset}
        isolated={isolated("rotor")}
      />
    </group>
  );
}
