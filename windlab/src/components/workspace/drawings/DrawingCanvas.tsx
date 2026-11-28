"use client";

import { useState } from "react";
import {
  TURBINE_COMPONENTS,
  TURBINE_ROOT_ID,
} from "@/data/turbine";
import type { Component, VerificationStatus } from "@/types/turbine";
import DimensionLine from "./DimensionLine";
import DrawingControls from "./DrawingControls";

type DrawingCanvasProps = {
  /** Currently selected component ID from the shared workspace state. */
  selectedId: string | null;
  /** Callback when a component is selected in the drawing. */
  onSelect: (id: string) => void;
};

const VIEW_LABELS: Record<string, string> = {
  front: "Front View",
  side: "Side View",
  top: "Top View",
  bottom: "Bottom View",
  isometric: "Isometric View",
};

/** Get dimension value and status for a component/dimension key. */
function getDimension(
  component: Component | null,
  dimKey: string
): { value: number | null; status: VerificationStatus } {
  if (!component) return { value: null, status: "TBD" };
  const dim = component.dimensions[dimKey];
  if (!dim) return { value: null, status: "TBD" };
  return { value: dim.value, status: dim.status };
}

function statusColor(status: VerificationStatus): string {
  switch (status) {
    case "verified":
      return "#4ade80";
    case "calculated":
      return "#22c55e";
    case "provisional":
      return "#fbbf24";
    case "TBD":
      return "#94a3b8";
    default:
      return "#94a3b8";
  }
}

export default function DrawingCanvas({
  selectedId,
  onSelect,
}: DrawingCanvasProps) {
  const [view, setView] = useState<string>("front");
  const [showDimensions, setShowDimensions] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [scale, setScale] = useState(1);

  const root = TURBINE_COMPONENTS[TURBINE_ROOT_ID];

  const overallHeight = getDimension(root, "overallHeight");
  const rotorDiameter = getDimension(root, "rotorDiameter");
  const rotorDim = getDimension(TURBINE_COMPONENTS["rotor"], "diameter");

  const isSelected = (id: string) => selectedId === id;

  const scaleFactor = 1 + (scale - 1) * 0.5;

  return (
    <div className="flex flex-col h-full w-full min-w-0 bg-zinc-950 relative overflow-hidden">
      {/* Drawing header */}
      <div className="px-2 py-1.5 border-b border-zinc-800 bg-zinc-900/50 shrink-0 flex items-center justify-between">
        <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
          technical drawings
        </span>
        <div className="flex items-center gap-2 text-[10px] font-mono">
          <span className="text-zinc-400">view:</span>
          <span className="text-green-400">{VIEW_LABELS[view]}</span>
        </div>
      </div>

      {/* Drawing canvas */}
      <div className="flex-1 overflow-auto p-4 bg-[#020617] relative">
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 800 600"
          className="w-full h-full"
        >
          {/* Defs for dimension arrows */}
          <defs>
            <marker
              id="dimArrow"
              markerWidth="8"
              markerHeight="8"
              refX="7"
              refY="3.5"
              orient="auto"
            >
              <polygon points="0,0 8,3.5 0,7" fill="currentColor" />
            </marker>
          </defs>

          {/* Views container */}
          <g transform={`scale(${scaleFactor})`}>
            {view === "front" && (
              <FrontView
                showDimensions={showDimensions}
                showLabels={showLabels}
                overallHeight={overallHeight}
                rotorDiameter={rotorDiameter}
                isSelected={isSelected}
                onSelect={onSelect}
              />
            )}
            {view === "side" && (
              <SideView
                showDimensions={showDimensions}
                showLabels={showLabels}
                overallHeight={overallHeight}
                isSelected={isSelected}
                onSelect={onSelect}
              />
            )}
            {view === "top" && (
              <TopView
                showDimensions={showDimensions}
                showLabels={showLabels}
                rotorDiameter={rotorDim}
                isSelected={isSelected}
                onSelect={onSelect}
              />
            )}
            {view === "bottom" && (
              <BottomView
                showDimensions={showDimensions}
                showLabels={showLabels}
                isSelected={isSelected}
                onSelect={onSelect}
              />
            )}
            {view === "isometric" && (
              <IsometricView
                showDimensions={showDimensions}
                showLabels={showLabels}
                overallHeight={overallHeight}
                rotorDiamature={rotorDiameter}
                isSelected={isSelected}
                onSelect={onSelect}
              />
            )}
          </g>

          {/* Notice banner */}
          <rect x="20" y="560" width="760" height="30" fill="#1e293b" rx="4" />
          <text
            x="30"
            y="580"
            fontFamily="monospace"
            fontSize={10}
            fill="#fbbf24"
          >
            Conceptual engineering drawing — dimensions marked provisional or TBD require engineering validation.
          </text>
        </svg>
      </div>

      <DrawingControls
        view={view}
        setView={setView}
        showDimensions={showDimensions}
        setShowDimensions={setShowDimensions}
        showLabels={showLabels}
        setShowLabels={setShowLabels}
        scale={scale}
        setScale={setScale}
        onPrint={() => {
          window.print();
        }}
      />
    </div>
  );
}

/* ============================================================
   FRONT VIEW
   ============================================================ */

type FrontViewProps = {
  showDimensions: boolean;
  showLabels: boolean;
  overallHeight: { value: number | null; status: VerificationStatus };
  rotorDiameter: { value: number | null; status: VerificationStatus };
  isSelected: (id: string) => boolean;
  onSelect: (id: string) => void;
};

function FrontView({
  showDimensions,
  showLabels,
  overallHeight,
  rotorDiameter,
  isSelected,
  onSelect,
}: FrontViewProps) {
  const cx = 400;
  const baseY = 520;
  const towerTop = baseY - 200; // tower height in drawing units (visual scale)
  const nacelleTop = towerTop - 30;
  const rotorCenterY = towerTop - 10;
  const rotorRadius = 90; // drawing units for 280mm

  const towerColor = isSelected("tower") ? "#4ade80" : "#1f2937";
  const nacelleColor = isSelected("nacelle") ? "#4ade80" : "#374151";
  const rotorColor = isSelected("rotor") ? "#4ade80" : "#4b5563";
  const foundationColor = isSelected("foundation") ? "#4ade80" : "#111827";

  return (
    <g>
      {/* Title */}
      {showLabels && (
        <text
          x={cx}
          y="30"
          fontFamily="monospace"
          fontSize={12}
          fill="#e2e8f0"
          textAnchor="middle"
          fontWeight="bold"
        >
          FRONT VIEW
        </text>
      )}

      {/* Foundation */}
      <rect
        x={cx - 100}
        y={baseY - 20}
        width={200}
        height={20}
        fill={foundationColor}
        stroke="#e2e8f0"
        strokeWidth={1}
        onClick={() => onSelect("foundation")}
        cursor="pointer"
        style={{ opacity: isSelected("foundation") ? 1 : 0.6 }}
      />

      {/* Tower */}
      <rect
        x={cx - 15}
        y={towerTop}
        width={30}
        height={baseY - 20 - towerTop}
        fill={towerColor}
        stroke="#e2e8f0"
        strokeWidth={1}
        onClick={() => onSelect("tower")}
        cursor="pointer"
        style={{ opacity: isSelected("tower") ? 1 : 0.6 }}
      />

      {/* Nacelle */}
      <rect
        x={cx - 40}
        y={nacelleTop}
        width={80}
        height={30}
        fill={nacelleColor}
        stroke="#e2e8f0"
        strokeWidth={1}
        onClick={() => onSelect("nacelle")}
        cursor="pointer"
        style={{ opacity: isSelected("nacelle") ? 1 : 0.6 }}
      />

      {/* Rotor */}
      <circle
        cx={cx}
        cy={rotorCenterY}
        r={rotorRadius}
        fill="none"
        stroke={rotorColor}
        strokeWidth={2}
        onClick={() => onSelect("rotor")}
        cursor="pointer"
        style={{ opacity: isSelected("rotor") ? 1 : 0.6 }}
      />
      <circle
        cx={cx}
        cy={rotorCenterY}
        r={8}
        fill={rotorColor}
        stroke="#e2e8f0"
        strokeWidth={1}
      />

      {/* Blade 1 vertical */}
      <line
        x1={cx}
        y1={rotorCenterY - rotorRadius}
        x2={cx}
        y2={rotorCenterY + rotorRadius}
        stroke={rotorColor}
        strokeWidth={1.5}
        opacity={0.6}
      />
      {/* Blade 2 and 3 at angles */}
      <line
        x1={cx}
        y1={rotorCenterY}
        x2={cx + rotorRadius * Math.cos((2 * Math.PI) / 3)}
        y2={rotorCenterY + rotorRadius * Math.sin((2 * Math.PI) / 3)}
        stroke={rotorColor}
        strokeWidth={1.5}
        opacity={0.6}
      />
      <line
        x1={cx}
        y1={rotorCenterY}
        x2={cx + rotorRadius * Math.cos((4 * Math.PI) / 3)}
        y2={rotorCenterY + rotorRadius * Math.sin((4 * Math.PI) / 3)}
        stroke={rotorColor}
        strokeWidth={1.5}
        opacity={0.6}
      />

      {/* Component labels */}
      {showLabels && (
        <g>
          <text
            x={cx}
            y={baseY + 12}
            fontFamily="monospace"
            fontSize={9}
            fill={isSelected("foundation") ? "#4ade80" : "#94a3b8"}
            textAnchor="middle"
          >
            Foundation / Rooftop Mounting
          </text>
          <text
            x={cx}
            y={towerTop - 5}
            fontFamily="monospace"
            fontSize={9}
            fill={isSelected("tower") ? "#4ade80" : "#94a3b8"}
            textAnchor="middle"
          >
            Tower
          </text>
          <text
            x={cx}
            y={nacelleTop - 5}
            fontFamily="monospace"
            fontSize={9}
            fill={isSelected("nacelle") ? "#4ade80" : "#94a3b8"}
            textAnchor="middle"
          >
            Nacelle
          </text>
          <text
            x={cx}
            y={rotorCenterY + rotorRadius + 14}
            fontFamily="monospace"
            fontSize={9}
            fill={isSelected("rotor") ? "#4ade80" : "#94a3b8"}
            textAnchor="middle"
          >
            Rotor (3 blades)
          </text>
        </g>
      )}

      {/* Dimension: Overall Height */}
      {showDimensions && overallHeight.value !== null && (
        <DimensionLine
          from={[cx - 140, baseY]}
          to={[cx - 140, towerTop - 35]}
          label={`${overallHeight.value} mm`}
          status={overallHeight.status}
          visible={true}
        />
      )}
      {showDimensions && overallHeight.value === null && (
        <DimensionLine
          from={[cx - 140, baseY]}
          to={[cx - 140, towerTop - 35]}
          label="TBD"
          status="TBD"
          visible={true}
        />
      )}

      {/* Dimension: Rotor Diameter */}
      {showDimensions && rotorDiameter.value !== null && (
        <DimensionLine
          from={[cx - rotorRadius - 30, rotorCenterY + 30]}
          to={[cx + rotorRadius + 30, rotorCenterY + 30]}
          label={`${rotorDiameter.value} mm`}
          status={rotorDiameter.status}
          visible={true}
        />
      )}
      {showDimensions && rotorDiameter.value === null && (
        <DimensionLine
          from={[cx - rotorRadius - 30, rotorCenterY + 30]}
          to={[cx + rotorRadius + 30, rotorCenterY + 30]}
          label="TBD"
          status="TBD"
          visible={true}
        />
      )}

      {/* Status badges */}
      {showLabels && (
        <g>
          <text
            x={cx + 150}
            y={baseY - 10}
            fontFamily="monospace"
            fontSize={9}
            fill={statusColor(overallHeight.status)}
          >
            overall height: {overallHeight.status}
          </text>
          <text
            x={cx + 150}
            y={rotorCenterY + 45}
            fontFamily="monospace"
            fontSize={9}
            fill={statusColor(rotorDiameter.status)}
          >
            rotor diameter: {rotorDiameter.status}
          </text>
        </g>
      )}
    </g>
  );
}

/* ============================================================
   SIDE VIEW
   ============================================================ */

type SideViewProps = {
  showDimensions: boolean;
  showLabels: boolean;
  overallHeight: { value: number | null; status: VerificationStatus };
  isSelected: (id: string) => boolean;
  onSelect: (id: string) => void;
};

function SideView({
  showDimensions,
  showLabels,
  overallHeight,
  isSelected,
  onSelect,
}: SideViewProps) {
  const cx = 400;
  const baseY = 520;
  const towerTop = baseY - 200;
  const nacelleTop = towerTop - 30;
  const rotorCenterY = towerTop - 10;
  const rotorRadius = 90;

  const towerColor = isSelected("tower") ? "#4ade80" : "#1f2937";
  const nacelleColor = isSelected("nacelle") ? "#4ade80" : "#374151";
  const foundationColor = isSelected("foundation") ? "#4ade80" : "#111827";

  return (
    <g transform="translate(0, 0)">
      {showLabels && (
        <text
          x={cx}
          y="30"
          fontFamily="monospace"
          fontSize={12}
          fill="#e2e8f0"
          textAnchor="middle"
          fontWeight="bold"
        >
          SIDE VIEW
        </text>
      )}

      {/* Foundation */}
      <rect
        x={cx - 70}
        y={baseY - 20}
        width={140}
        height={20}
        fill={foundationColor}
        stroke="#e2e8f0"
        strokeWidth={1}
        onClick={() => onSelect("foundation")}
        cursor="pointer"
        style={{ opacity: isSelected("foundation") ? 1 : 0.6 }}
      />

      {/* Tower */}
      <rect
        x={cx - 15}
        y={towerTop}
        width={30}
        height={baseY - 20 - towerTop}
        fill={towerColor}
        stroke="#e2e8f0"
        strokeWidth={1}
        onClick={() => onSelect("tower")}
        cursor="pointer"
        style={{ opacity: isSelected("tower") ? 1 : 0.6 }}
      />

      {/* Nacelle */}
      <rect
        x={cx - 50}
        y={nacelleTop}
        width={100}
        height={30}
        fill={nacelleColor}
        stroke="#e2e8f0"
        strokeWidth={1}
        onClick={() => onSelect("nacelle")}
        cursor="pointer"
        style={{ opacity: isSelected("nacelle") ? 1 : 0.6 }}
      />

      {/* Rotor (edge-on) */}
      <line
        x1={cx - rotorRadius}
        y1={rotorCenterY}
        x2={cx + rotorRadius}
        y2={rotorCenterY}
        stroke="#4b5563"
        strokeWidth={2}
        opacity={0.6}
      />
      <circle
        cx={cx + rotorRadius}
        cy={rotorCenterY}
        r={6}
        fill="#4b5563"
        stroke="#e2e8f0"
        strokeWidth={1}
      />

      {showLabels && (
        <g>
          <text
            x={cx}
            y={baseY + 12}
            fontFamily="monospace"
            fontSize={9}
            fill={isSelected("foundation") ? "#4ade80" : "#94a3b8"}
            textAnchor="middle"
          >
            Foundation / Rooftop Mounting
          </text>
          <text
            x={cx}
            y={towerTop - 5}
            fontFamily="monospace"
            fontSize={9}
            fill={isSelected("tower") ? "#4ade80" : "#94a3b8"}
            textAnchor="middle"
          >
            Tower
          </text>
          <text
            x={cx}
            y={nacelleTop - 5}
            fontFamily="monospace"
            fontSize={9}
            fill={isSelected("nacelle") ? "#4ade80" : "#94a3b8"}
            textAnchor="middle"
          >
            Nacelle
          </text>
          <text
            x={cx + rotorRadius + 12}
            y={rotorCenterY}
            fontFamily="monospace"
            fontSize={9}
            fill="#94a3b8"
            textAnchor="start"
          >
            Rotor (edge)
          </text>
        </g>
      )}

      {showDimensions && (
        <DimensionLine
          from={[cx - 130, baseY]}
          to={[cx - 130, towerTop - 35]}
          label={overallHeight.value !== null ? `${overallHeight.value} mm` : "TBD"}
          status={overallHeight.status}
          visible={true}
        />
      )}
    </g>
  );
}

/* ============================================================
   TOP VIEW
   ============================================================ */

type TopViewProps = {
  showDimensions: boolean;
  showLabels: boolean;
  rotorDiameter: { value: number | null; status: VerificationStatus };
  isSelected: (id: string) => boolean;
  onSelect: (id: string) => void;
};

function TopView({
  showDimensions,
  showLabels,
  rotorDiameter,
  isSelected,
  onSelect,
}: TopViewProps) {
  const cx = 400;
  const cy = 280;
  const rotorRadius = 90;
  const hubRadius = 20;
  const nacelleWidth = 50;
  const nacelleDepth = 80;

  const rotorColor = isSelected("rotor") ? "#4ade80" : "#4b5563";
  const hubColor = isSelected("hub") ? "#4ade80" : "#4b5563";
  const nacelleColor = isSelected("nacelle") ? "#4ade80" : "#374151";

  return (
    <g>
      {showLabels && (
        <text
          x={cx}
          y="30"
          fontFamily="monospace"
          fontSize={12}
          fill="#e2e8f0"
          textAnchor="middle"
          fontWeight="bold"
        >
          TOP VIEW
        </text>
      )}

      {/* Rotor disk */}
      <circle
        cx={cx}
        cy={cy}
        r={rotorRadius}
        fill="none"
        stroke={rotorColor}
        strokeWidth={2}
        onClick={() => onSelect("rotor")}
        cursor="pointer"
        style={{ opacity: isSelected("rotor") ? 1 : 0.6 }}
      />

      {/* Hub */}
      <circle
        cx={cx}
        cy={cy}
        r={hubRadius}
        fill={hubColor}
        stroke="#e2e8f0"
        strokeWidth={1}
        onClick={() => onSelect("hub")}
        cursor="pointer"
        style={{ opacity: isSelected("hub") ? 1 : 0.6 }}
      />

      {/* Nacelle (from top, behind rotor center) */}
      <rect
        x={cx - nacelleWidth / 2}
        y={cy - rotorRadius - nacelleDepth}
        width={nacelleWidth}
        height={nacelleDepth}
        fill={nacelleColor}
        stroke="#e2e8f0"
        strokeWidth={1}
        onClick={() => onSelect("nacelle")}
        cursor="pointer"
        style={{ opacity: isSelected("nacelle") ? 1 : 0.6 }}
      />

      {/* Blades */}
      <line
        x1={cx - rotorRadius}
        y1={cy}
        x2={cx + rotorRadius}
        y2={cy}
        stroke={rotorColor}
        strokeWidth={2}
        opacity={0.7}
      />
      <line
        x1={cx}
        y1={cy - rotorRadius}
        x2={cx}
        y2={cy + rotorRadius}
        stroke={rotorColor}
        strokeWidth={2}
        opacity={0.7}
      />
      <line
        x1={cx}
        y1={cy}
        x2={cx + rotorRadius * Math.cos((2 * Math.PI) / 3)}
        y2={cy + rotorRadius * Math.sin((2 * Math.PI) / 3)}
        stroke={rotorColor}
        strokeWidth={2}
        opacity={0.7}
      />
      <line
        x1={cx}
        y1={cy}
        x2={cx + rotorRadius * Math.cos((4 * Math.PI) / 3)}
        y2={cy + rotorRadius * Math.sin((4 * Math.PI) / 3)}
        stroke={rotorColor}
        strokeWidth={2}
        opacity={0.7}
      />

      {showLabels && (
        <g>
          <text
            x={cx}
            y={cy + rotorRadius + 14}
            fontFamily="monospace"
            fontSize={9}
            fill={isSelected("rotor") ? "#4ade80" : "#94a3b8"}
            textAnchor="middle"
          >
            Rotor (3 blades)
          </text>
          <text
            x={cx}
            y={cy - rotorRadius - nacelleDepth - 8}
            fontFamily="monospace"
            fontSize={9}
            fill={isSelected("nacelle") ? "#4ade80" : "#94a3b8"}
            textAnchor="middle"
          >
            Nacelle
          </text>
        </g>
      )}

      {showDimensions && (
        <DimensionLine
          from={[cx - rotorRadius - 30, cy]}
          to={[cx + rotorRadius + 30, cy]}
          label={
            rotorDiameter.value !== null
              ? `${rotorDiameter.value} mm`
              : "TBD"
          }
          status={rotorDiameter.status}
          visible={true}
        />
      )}
    </g>
  );
}

/* ============================================================
   BOTTOM VIEW
   ============================================================ */

type BottomViewProps = {
  showDimensions: boolean;
  showLabels: boolean;
  isSelected: (id: string) => boolean;
  onSelect: (id: string) => void;
};

function BottomView({
  showDimensions,
  showLabels,
  isSelected,
  onSelect,
}: BottomViewProps) {
  const cx = 400;
  const cy = 280;

  const foundationColor = isSelected("foundation") ? "#4ade80" : "#111827";
  const towerColor = isSelected("tower") ? "#4ade80" : "#1f2937";

  return (
    <g>
      {showLabels && (
        <text
          x={cx}
          y="30"
          fontFamily="monospace"
          fontSize={12}
          fill="#e2e8f0"
          textAnchor="middle"
          fontWeight="bold"
        >
          BOTTOM VIEW
        </text>
      )}

      {/* Foundation / mounting base */}
      <rect
        x={cx - 80}
        y={cy - 60}
        width={160}
        height={120}
        fill={foundationColor}
        stroke="#e2e8f0"
        strokeWidth={1}
        onClick={() => onSelect("foundation")}
        cursor="pointer"
        style={{ opacity: isSelected("foundation") ? 1 : 0.6 }}
      />

      {/* Tower center */}
      <rect
        x={cx - 10}
        y={cy - 10}
        width={20}
        height={20}
        fill={towerColor}
        stroke="#e2e8f0"
        strokeWidth={1}
        onClick={() => onSelect("tower")}
        cursor="pointer"
        style={{ opacity: isSelected("tower") ? 1 : 0.6 }}
      />

      {showLabels && (
        <g>
          <text
            x={cx}
            y={cy + 80}
            fontFamily="monospace"
            fontSize={9}
            fill={isSelected("foundation") ? "#4ade80" : "#94a3b8"}
            textAnchor="middle"
          >
            Foundation / Rooftop Mounting
          </text>
          <text
            x={cx}
            y={cy - 75}
            fontFamily="monospace"
            fontSize={9}
            fill={isSelected("tower") ? "#4ade80" : "#94a3b8"}
            textAnchor="middle"
          >
            Tower (center)
          </text>
        </g>
      )}

      {showDimensions && (
        <text
          x={cx}
          y={cy - 80}
          fontFamily="monospace"
          fontSize={9}
          fill="#94a3b8"
          textAnchor="middle"
        >
          Foundation dimensions: TBD
        </text>
      )}
    </g>
  );
}

/* ============================================================
   ISOMETRIC VIEW
   ============================================================ */

type IsometricViewProps = {
  showDimensions: boolean;
  showLabels: boolean;
  overallHeight: { value: number | null; status: VerificationStatus };
  rotorDiamature: { value: number | null; status: VerificationStatus };
  isSelected: (id: string) => boolean;
  onSelect: (id: string) => void;
};

function IsometricView({
  showDimensions,
  showLabels,
  overallHeight,
  rotorDiamature,
  isSelected,
  onSelect,
}: IsometricViewProps) {
  const cx = 400;
  const cy = 280;

  return (
    <g>
      {showLabels && (
        <text
          x={cx}
          y="30"
          fontFamily="monospace"
          fontSize={12}
          fill="#e2e8f0"
          textAnchor="middle"
          fontWeight="bold"
        >
          ISOMETRIC VIEW (CONCEPTUAL)
        </text>
      )}

      {/* Simplified isometric representation using stacked rectangles */}
      {/* Foundation */}
      <rect
        x={cx - 70}
        y={cy + 40}
        width={140}
        height={30}
        fill={isSelected("foundation") ? "#4ade80" : "#111827"}
        stroke="#e2e8f0"
        strokeWidth={1}
        onClick={() => onSelect("foundation")}
        cursor="pointer"
      />

      {/* Tower */}
      <rect
        x={cx - 12}
        y={cy - 120}
        width={24}
        height={160}
        fill={isSelected("tower") ? "#4ade80" : "#1f2937"}
        stroke="#e2e8f0"
        strokeWidth={1}
        onClick={() => onSelect("tower")}
        cursor="pointer"
      />

      {/* Nacelle */}
      <rect
        x={cx - 35}
        y={cy - 150}
        width={70}
        height={25}
        fill={isSelected("nacelle") ? "#4ade80" : "#374151"}
        stroke="#e2e8f0"
        strokeWidth={1}
        onClick={() => onSelect("nacelle")}
        cursor="pointer"
      />

      {/* Rotor circle (edge) */}
      <ellipse
        cx={cx}
        cy={cy - 150}
        rx={80}
        ry={25}
        fill="none"
        stroke={isSelected("rotor") ? "#4ade80" : "#4b5563"}
        strokeWidth={2}
        onClick={() => onSelect("rotor")}
        cursor="pointer"
      />

      {/* Generator inside nacelle */}
      <rect
        x={cx - 15}
        y={cy - 155}
        width={30}
        height={15}
        fill={isSelected("generator") ? "#4ade80" : "#6b7280"}
        stroke="#e2e8f0"
        strokeWidth={1}
        onClick={() => onSelect("generator")}
        cursor="pointer"
      />

      {/* Blade 1 label */}
      <text
        x={cx + 90}
        y={cy - 130}
        fontFamily="monospace"
        fontSize={9}
        fill={isSelected("blade-1") ? "#4ade80" : "#94a3b8"}
      >
        Blade 1
      </text>

      {showLabels && (
        <g>
          <text
            x={cx}
            y={cy + 85}
            fontFamily="monospace"
            fontSize={9}
            fill="#94a3b8"
            textAnchor="middle"
          >
            Conceptual representation — not manufacturing CAD
          </text>
        </g>
      )}

      {showDimensions && (
        <g>
          <text
            x={cx - 120}
            y={cy - 40}
            fontFamily="monospace"
            fontSize={9}
            fill={statusColor(overallHeight.status)}
          >
            Overall height: {overallHeight.value !== null ? overallHeight.value + " mm" : "TBD"} ({overallHeight.status})
          </text>
          <text
            x={cx - 120}
            y={cy - 25}
            fontFamily="monospace"
            fontSize={9}
            fill={statusColor(rotorDiamature.status)}
          >
            Rotor diameter: {rotorDiamature.value !== null ? rotorDiamature.value + " mm" : "TBD"} ({rotorDiamature.status})
          </text>
        </g>
      )}
    </g>
  );
}
