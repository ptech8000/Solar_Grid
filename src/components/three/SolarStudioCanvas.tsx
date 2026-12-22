"use client";

import React, { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Lightformer,
  OrbitControls,
} from "@react-three/drei";
import * as THREE from "three";
import { SolarSystemSku } from "@/lib/brands";
import { AgbaraBoxChassis } from "./AgbaraBoxChassis";
import { AllInOneChassis } from "./AllInOneChassis";
import { WallHybridChassis } from "./WallHybridChassis";
import { RackInverterChassis } from "./RackInverterChassis";
import { SolarArrayMesh } from "./SolarArrayMesh";
import { Hotspots } from "./Hotspots";
import { buildShowroomFloorTexture } from "./studioTextures";

export type CameraPreset = "hero" | "front" | "side" | "solar";

const CAMERA_PRESET_TARGETS: Record<
  CameraPreset,
  { pos: [number, number, number]; target: [number, number, number] }
> = {
  hero: { pos: [3.4, 2.25, 4.1], target: [0, 0.95, -0.2] },
  front: { pos: [0, 1.35, 3.6], target: [0, 1.0, 0.2] },
  side: { pos: [-3.3, 1.4, 1.4], target: [0, 0.9, 0.1] },
  solar: { pos: [2.6, 2.9, -4.4], target: [0, 0.75, -1.6] },
};

function CameraRig({
  preset,
  controlsRef,
}: {
  preset: CameraPreset;
  controlsRef: React.RefObject<React.ComponentRef<typeof OrbitControls> | null>;
}) {
  const { camera } = useThree();
  const isTransitioning = useRef(false);
  const desiredPos = useRef(new THREE.Vector3(...CAMERA_PRESET_TARGETS.hero.pos));
  const desiredTarget = useRef(
    new THREE.Vector3(...CAMERA_PRESET_TARGETS.hero.target)
  );

  useEffect(() => {
    const cfg = CAMERA_PRESET_TARGETS[preset];
    desiredPos.current.set(...cfg.pos);
    desiredTarget.current.set(...cfg.target);
    isTransitioning.current = true;
  }, [preset]);

  useFrame((_, delta) => {
    if (!isTransitioning.current) return;
    const step = Math.min(1, delta * 4.5);
    camera.position.lerp(desiredPos.current, step);
    if (controlsRef.current) {
      controlsRef.current.target.lerp(desiredTarget.current, step);
      controlsRef.current.update();
    }
    if (camera.position.distanceTo(desiredPos.current) < 0.04) {
      isTransitioning.current = false;
    }
  });

  return null;
}

function ShowroomPlinth({ accentHex }: { accentHex: string }) {
  const floorTex = useMemo(() => buildShowroomFloorTexture(), []);
  useEffect(() => {
    return () => {
      floorTex.dispose();
    };
  }, [floorTex]);

  return (
    <group position={[0, 0, -0.45]}>
      {/* Raised Tactile Terrazzo Architectural Plinth */}
      <mesh position={[0, -0.07, 0]} receiveShadow>
        <cylinderGeometry args={[4.45, 4.58, 0.14, 72]} />
        <meshStandardMaterial
          map={floorTex}
          roughness={0.78}
          metalness={0.04}
        />
      </mesh>

      {/* Brushed Aluminum Perimeter Bezel */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.004, 0]}>
        <ringGeometry args={[4.38, 4.46, 72]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.85} roughness={0.22} />
      </mesh>

      {/* Subtle Brand Accent Inlay Ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0]}>
        <ringGeometry args={[4.28, 4.33, 72]} />
        <meshBasicMaterial color={accentHex} transparent opacity={0.65} />
      </mesh>

      {/* Infinite Seamless Studio Floor Plane */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.142, 0]}
        receiveShadow
      >
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color="#e6e3db" roughness={0.95} />
      </mesh>
    </group>
  );
}

interface SolarStudioCanvasProps {
  sku: SolarSystemSku;
  panelCount: number;
  acOutputOn: boolean;
  autoRotate: boolean;
  showHotspots: boolean;
  cameraPreset: CameraPreset;
}

export function SolarStudioCanvas({
  sku,
  panelCount,
  acOutputOn,
  autoRotate,
  showHotspots,
  cameraPreset,
}: SolarStudioCanvasProps) {
  const controlsRef = useRef<React.ComponentRef<typeof OrbitControls> | null>(null);

  return (
    <div className="relative h-full min-h-[400px] w-full sm:min-h-[540px]">
      <Canvas
        shadows="percentage"
        dpr={[1, 2]}
        camera={{ position: [3.4, 2.25, 4.1], fov: 38 }}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.06,
        }}
      >
        {/* Warm Architectural Gallery Backdrop */}
        <color attach="background" args={["#E8E5DD"]} />
        <fog attach="fog" args={["#E8E5DD", 12, 26]} />

        {/* Studio Three-Point Daylight Lighting */}
        <ambientLight intensity={0.5} />
        <hemisphereLight args={["#ffffff", "#d6d3cb", 0.55]} />
        <directionalLight
          position={[5.5, 9.5, 5.5]}
          intensity={1.55}
          castShadow
          shadow-mapSize={[2048, 2048]}
          shadow-bias={-0.0004}
          shadow-camera-near={1}
          shadow-camera-far={25}
          shadow-camera-left={-6}
          shadow-camera-right={6}
          shadow-camera-top={6}
          shadow-camera-bottom={-6}
        />
        <directionalLight
          position={[-5, 4, -4]}
          intensity={0.45}
          color="#fff7ed"
        />

        {/* Procedural Studio Softbox Environment Reflections */}
        <Environment resolution={256} frames={1}>
          {/* Overhead Diffused Key Softbox */}
          <Lightformer
            form="rect"
            intensity={2.6}
            position={[0, 7, 1]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={[10, 6, 1]}
            color="#ffffff"
          />
          {/* Warm Sunlit Left Rim Strip */}
          <Lightformer
            form="rect"
            intensity={2.0}
            position={[-7, 3.5, 2]}
            rotation={[0, Math.PI / 2, 0]}
            scale={[6, 3.5, 1]}
            color="#fff7ed"
          />
          {/* Cool Architectural Sky Fill Right */}
          <Lightformer
            form="rect"
            intensity={1.6}
            position={[7, 3, -1]}
            rotation={[0, -Math.PI / 2, 0]}
            scale={[6, 3.5, 1]}
            color="#ecfdf5"
          />
          {/* Rear Specular Hairlight for Solar Glass Sheen */}
          <Lightformer
            form="ring"
            intensity={1.5}
            position={[0, 4, -7]}
            scale={[5, 5, 1]}
            color="#ffffff"
          />
        </Environment>

        <Suspense fallback={null}>
          <group>
            <ShowroomPlinth accentHex={sku.brandAccentHex} />

            <ContactShadows
              position={[0, 0.006, -0.35]}
              opacity={0.42}
              scale={10.5}
              blur={2.1}
              far={4.5}
              color="#292524"
            />

            {/* Dynamic Beveled Hardware Form-Factor Template */}
            {sku.formFactor === "PORTABLE_BRIEFCASE" && (
              <AgbaraBoxChassis sku={sku} acOutputOn={acOutputOn} />
            )}
            {sku.formFactor === "ALL_IN_ONE_STATION" && (
              <AllInOneChassis sku={sku} acOutputOn={acOutputOn} />
            )}
            {sku.formFactor === "WALL_HYBRID" && (
              <WallHybridChassis sku={sku} acOutputOn={acOutputOn} />
            )}
            {sku.formFactor === "RACK_INVERTER" && (
              <RackInverterChassis sku={sku} acOutputOn={acOutputOn} />
            )}

            {/* Photorealistic 1-8 Monocrystalline Solar Panel Array */}
            <SolarArrayMesh
              panelCount={panelCount}
              panelWatts={sku.includedPanelW}
              formFactor={sku.formFactor}
            />

            {/* Interactive Hardware Hotspots */}
            <Hotspots
              sku={sku}
              panelCount={panelCount}
              visible={showHotspots}
            />
          </group>
        </Suspense>

        <CameraRig preset={cameraPreset} controlsRef={controlsRef} />

        <OrbitControls
          ref={controlsRef}
          makeDefault
          target={[0, 0.95, -0.2]}
          autoRotate={autoRotate}
          autoRotateSpeed={0.95}
          enableDamping
          dampingFactor={0.07}
          minDistance={2.2}
          maxDistance={9.5}
          maxPolarAngle={Math.PI / 2 - 0.04}
        />
      </Canvas>
    </div>
  );
}
