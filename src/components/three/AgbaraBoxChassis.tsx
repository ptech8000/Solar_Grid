"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { SolarSystemSku } from "@/lib/brands";
import { buildAgbaraBoxFaceTexture } from "./brandTextures";

interface ChassisProps {
  sku: SolarSystemSku;
  acOutputOn: boolean;
}

export function AgbaraBoxChassis({ sku, acOutputOn }: ChassisProps) {
  const fanRef = useRef<THREE.Group>(null);

  const faceTexture = useMemo(
    () => buildAgbaraBoxFaceTexture(sku, acOutputOn),
    [sku, acOutputOn]
  );

  useEffect(() => {
    return () => {
      faceTexture.dispose();
    };
  }, [faceTexture]);

  useFrame((_, delta) => {
    if (fanRef.current && acOutputOn) {
      fanRef.current.rotation.x += delta * 9.5;
    }
  });

  return (
    <group position={[0, 0.72, 0.28]}>
      {/* Main Beveled Grey Industrial Enclosure Body */}
      <RoundedBox
        args={[1.58, 1.18, 0.64]}
        radius={0.055}
        smoothness={4}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial
          color="#64748b"
          roughness={0.42}
          metalness={0.28}
          clearcoat={0.25}
          clearcoatRoughness={0.4}
        />
      </RoundedBox>

      {/* Beveled Off-White Front Cover Plate */}
      <RoundedBox
        args={[1.46, 1.06, 0.05]}
        radius={0.025}
        smoothness={4}
        position={[0, 0, 0.32]}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial
          color="#f3f2ec"
          roughness={0.32}
          metalness={0.06}
          clearcoat={0.45}
          clearcoatRoughness={0.25}
        />
      </RoundedBox>

      {/* High-Res P-TECH Front Faceplate with Subtle Glass Clearcoat */}
      <mesh position={[0, 0, 0.348]}>
        <planeGeometry args={[1.4, 1.0]} />
        <meshPhysicalMaterial
          map={faceTexture}
          roughness={0.22}
          metalness={0.06}
          clearcoat={0.7}
          clearcoatRoughness={0.14}
        />
      </mesh>

      {/* 4 Machined Corner Screws */}
      {[
        [-0.65, 0.45],
        [0.65, 0.45],
        [-0.65, -0.45],
        [0.65, -0.45],
      ].map(([x, y], idx) => (
        <mesh
          key={idx}
          position={[x, y, 0.354]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <cylinderGeometry args={[0.026, 0.026, 0.02, 16]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.92} roughness={0.2} />
        </mesh>
      ))}

      {/* Physical 3D Glowing Green & Red Indicator Lenses */}
      <mesh position={[0.42, 0.13, 0.355]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.032, 0.032, 0.022, 18]} />
        <meshStandardMaterial
          color="#22c55e"
          emissive="#22c55e"
          emissiveIntensity={acOutputOn ? 2.1 : 0.12}
          roughness={0.15}
        />
      </mesh>
      <mesh position={[0.42, -0.04, 0.355]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.032, 0.032, 0.022, 18]} />
        <meshStandardMaterial
          color="#ef4444"
          emissive="#ef4444"
          emissiveIntensity={acOutputOn ? 0.25 : 1.1}
          roughness={0.15}
        />
      </mesh>

      {/* Ergonomic Matte-Black T-Bar Carry Handle */}
      <group position={[0, 0.68, 0]}>
        <RoundedBox args={[0.09, 0.19, 0.09]} radius={0.02} position={[-0.36, -0.02, 0]} castShadow>
          <meshStandardMaterial color="#18181b" roughness={0.65} />
        </RoundedBox>
        <RoundedBox args={[0.09, 0.19, 0.09]} radius={0.02} position={[0.36, -0.02, 0]} castShadow>
          <meshStandardMaterial color="#18181b" roughness={0.65} />
        </RoundedBox>
        <RoundedBox args={[0.94, 0.095, 0.12]} radius={0.035} position={[0, 0.09, 0]} castShadow>
          <meshStandardMaterial color="#18181b" roughness={0.58} />
        </RoundedBox>
      </group>

      {/* Side Enclosure Knockouts */}
      {[-0.3, 0.3].map((y, idx) => (
        <mesh
          key={idx}
          position={[-0.795, y, -0.16]}
          rotation={[0, 0, Math.PI / 2]}
        >
          <cylinderGeometry args={[0.07, 0.07, 0.014, 20]} />
          <meshStandardMaterial color="#475569" roughness={0.55} metalness={0.3} />
        </mesh>
      ))}

      {/* LEFT SIDE: Red/Black Heavy Binding Posts + Spinning Cooling Fan */}
      <group position={[-0.8, 0, 0.04]}>
        <mesh position={[0, 0.32, 0.12]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.056, 0.056, 0.1, 20]} />
          <meshPhysicalMaterial color="#dc2626" roughness={0.28} clearcoat={0.6} />
        </mesh>
        <mesh position={[0, 0.14, 0.12]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.056, 0.056, 0.1, 20]} />
          <meshPhysicalMaterial color="#111827" roughness={0.32} clearcoat={0.5} />
        </mesh>

        {/* Recessed Fan Shroud */}
        <mesh position={[0.01, -0.22, 0.06]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.22, 0.22, 0.035, 28]} />
          <meshStandardMaterial color="#0f172a" roughness={0.55} />
        </mesh>
        <group ref={fanRef} position={[-0.016, -0.22, 0.06]}>
          {[0, 1, 2, 3, 4].map((b) => (
            <mesh key={b} rotation={[(b * Math.PI * 2) / 5, 0, 0]}>
              <boxGeometry args={[0.015, 0.33, 0.058]} />
              <meshStandardMaterial color="#334155" roughness={0.4} metalness={0.3} />
            </mesh>
          ))}
        </group>
      </group>

      {/* RIGHT SIDE: Universal AC Socket + Illuminated Red Rocker Switch */}
      <group position={[0.8, 0, 0.05]}>
        <RoundedBox args={[0.045, 0.35, 0.33]} radius={0.015} position={[0, 0.12, 0.04]} castShadow>
          <meshPhysicalMaterial color="#f8fafc" roughness={0.28} clearcoat={0.4} />
        </RoundedBox>
        <mesh position={[0.026, 0.18, 0.04]}>
          <boxGeometry args={[0.01, 0.06, 0.03]} />
          <meshStandardMaterial color="#0f172a" />
        </mesh>
        <mesh position={[0.026, 0.08, -0.02]}>
          <boxGeometry args={[0.01, 0.04, 0.06]} />
          <meshStandardMaterial color="#0f172a" />
        </mesh>
        <mesh position={[0.026, 0.08, 0.1]}>
          <boxGeometry args={[0.01, 0.04, 0.06]} />
          <meshStandardMaterial color="#0f172a" />
        </mesh>

        <RoundedBox
          args={[0.065, 0.145, 0.095]}
          radius={0.015}
          position={[0.02, -0.22, 0.04]}
          rotation={[0, 0, acOutputOn ? -0.18 : 0.18]}
        >
          <meshPhysicalMaterial
            color="#dc2626"
            emissive="#ef4444"
            emissiveIntensity={acOutputOn ? 0.9 : 0.05}
            roughness={0.22}
            clearcoat={0.8}
          />
        </RoundedBox>
      </group>

      {/* 4 Anti-Vibration Rubber Feet */}
      {[
        [-0.6, -0.62, 0.2],
        [0.6, -0.62, 0.2],
        [-0.6, -0.62, -0.2],
        [0.6, -0.62, -0.2],
      ].map(([x, y, z], i) => (
        <mesh key={i} position={[x, y, z]}>
          <cylinderGeometry args={[0.072, 0.085, 0.07, 16]} />
          <meshStandardMaterial color="#18181b" roughness={0.9} />
        </mesh>
      ))}
    </group>
  );
}
