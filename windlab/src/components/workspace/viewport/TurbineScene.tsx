"use client";

import { useRef, useEffect } from "react";
import { useThree } from "@react-three/fiber";
import { OrbitControls, Grid } from "@react-three/drei";
import * as THREE from "three";
import { useViewportStore } from "./useViewportStore";
import TurbineModel from "./TurbineModel";

type TurbineSceneProps = {
  selectedId: string | null;
  onSelect: (id: string) => void;
};

export default function TurbineScene({
  selectedId,
  onSelect,
}: TurbineSceneProps) {
  const { isCameraResetRequested, setCameraResetRequested } =
    useViewportStore();
  const camera = useThree((state) => state.camera);

  const isResetting = useRef(false);
  const startPos = useRef(new THREE.Vector3());
  const resetFrameId = useRef(0);

  // Handle camera reset when requested by the control panel.
  useEffect(() => {
    if (!isCameraResetRequested || isResetting.current) return;

    isResetting.current = true;
    startPos.current.copy(camera.position);
    const targetPos = new THREE.Vector3(0.6, 0.5, 0.9);
    let progress = 0;

    const animate = () => {
      progress += 0.08;
      if (progress >= 1) {
        camera.position.copy(targetPos);
        camera.lookAt(0, 0, 0);
        isResetting.current = false;
        setCameraResetRequested(false);
        cancelAnimationFrame(resetFrameId.current);
        return;
      }
      camera.position.lerpVectors(startPos.current, targetPos, progress);
      camera.lookAt(0, 0, 0);
      resetFrameId.current = requestAnimationFrame(animate);
    };

    resetFrameId.current = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(resetFrameId.current);
  }, [
    isCameraResetRequested,
    camera,
    setCameraResetRequested,
  ]);

  return (
    <>
      <perspectiveCamera
        position={[0.6, 0.5, 0.9]}
        fov={45}
        near={0.01}
        far={10}
      />
      <OrbitControls
        enableDamping
        dampingFactor={0.05}
        enablePan={true}
        enableZoom={true}
        enableRotate={true}
        minDistance={0.2}
        maxDistance={5}
      />
      <ambientLight intensity={0.6} color="#ffffff" />
      <directionalLight
        position={[2, 4, 3]}
        intensity={1.0}
        color="#ffffff"
        castShadow
      />
      <pointLight position={[-2, 2, -2]} intensity={0.5} color="#ffffff" />

      {/* Grid reference on the ground plane */}
      <Grid
        args={[2, 1, 0x4b5563, 0x1f2937]}
        position={[0, 0, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      />

      {/* Subtle coordinate axes indicator */}
      <axesHelper args={[0.3]} />

      {/* The turbine model */}
      <TurbineModel selectedId={selectedId} onSelect={onSelect} />
    </>
  );
}
