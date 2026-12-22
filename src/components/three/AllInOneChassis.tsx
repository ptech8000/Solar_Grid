"use client";

import React, { useEffect, useMemo } from "react";
import { RoundedBox } from "@react-three/drei";
import { SolarSystemSku } from "@/lib/brands";
import { buildAllInOneFaceTexture } from "./brandTextures";

interface ChassisProps {
  sku: SolarSystemSku;
  acOutputOn: boolean;
}

/**
 * Form Factor 2: ALL_IN_ONE_STATION (Beveled EcoFlow DELTA 2 / RIVER 2 Max & itel PowerTank)
 */
export function AllInOneChassis({ sku, acOutputOn }: ChassisProps) {
  const isEcoFlow = sku.brandId === "ecoflow";
  const isBluetti = sku.brandId === "bluetti";
  const isLarge = sku.inverterW >= 1000;
  const scale = isLarge ? 1.08 : 0.94;

  const faceTexture = useMemo(
    () => buildAllInOneFaceTexture(sku, acOutputOn),
    [sku, acOutputOn]
  );

  useEffect(() => {
    return () => {
      faceTexture.dispose();
    };
  }, [faceTexture]);

  return (
    <group position={[0, 0.64 * scale, 0.28]} scale={scale}>
      {/* Beveled Matte-Charcoal Polymer Lower Body */}
      <RoundedBox
        args={[1.7, 0.8, 0.98]}
        radius={0.07}
        smoothness={4}
        position={[0, -0.14, 0]}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial
          color="#1e222a"
          roughness={0.44}
          metalness={0.18}
          clearcoat={0.2}
          clearcoatRoughness={0.45}
        />
      </RoundedBox>

      {/* Beveled Upper Deck (EcoFlow Signature Satin Silver-Grey vs itel Dark Slate) */}
      <RoundedBox
        args={[1.7, 0.34, 0.98]}
        radius={0.065}
        smoothness={4}
        position={[0, 0.38, 0]}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial
          color={isEcoFlow ? "#b0b7c2" : "#282e38"}
          roughness={isEcoFlow ? 0.28 : 0.4}
          metalness={isEcoFlow ? 0.48 : 0.22}
          clearcoat={isEcoFlow ? 0.35 : 0.2}
        />
      </RoundedBox>

      {/* Accent Trim Seam */}
      <RoundedBox
        args={[1.71, 0.032, 0.99]}
        radius={0.01}
        position={[0, 0.24, 0]}
      >
        <meshStandardMaterial
          color={isEcoFlow ? "#06b6d4" : isBluetti ? "#0284c7" : "#e11d48"}
          roughness={0.3}
          metalness={0.35}
        />
      </RoundedBox>

      {/* Molded Industrial Handles */}
      {isEcoFlow || isBluetti ? (
        <>
          {[-0.79, 0.79].map((x, idx) => (
            <group key={idx} position={[x, 0.56, 0]}>
              <RoundedBox args={[0.11, 0.13, 0.94]} radius={0.035} smoothness={4} castShadow>
                <meshPhysicalMaterial color="#a6aeb9" roughness={0.3} metalness={0.45} />
              </RoundedBox>
              <RoundedBox args={[0.11, 0.14, 0.14]} radius={0.02} position={[0, -0.06, 0.38]}>
                <meshStandardMaterial color="#475569" roughness={0.45} />
              </RoundedBox>
              <RoundedBox args={[0.11, 0.14, 0.14]} radius={0.02} position={[0, -0.06, -0.38]}>
                <meshStandardMaterial color="#475569" roughness={0.45} />
              </RoundedBox>
            </group>
          ))}
        </>
      ) : (
        <group position={[0, 0.62, 0]}>
          <RoundedBox args={[0.095, 0.16, 0.12]} radius={0.02} position={[-0.34, -0.04, 0]} castShadow>
            <meshStandardMaterial color="#18181b" roughness={0.6} />
          </RoundedBox>
          <RoundedBox args={[0.095, 0.16, 0.12]} radius={0.02} position={[0.34, -0.04, 0]} castShadow>
            <meshStandardMaterial color="#18181b" roughness={0.6} />
          </RoundedBox>
          <RoundedBox args={[0.86, 0.095, 0.14]} radius={0.035} position={[0, 0.06, 0]} castShadow>
            <meshPhysicalMaterial color="#e11d48" roughness={0.32} clearcoat={0.45} />
          </RoundedBox>
        </group>
      )}

      {/* High-Res Gloss-Glass Front Port & Smart LCD Faceplate */}
      <mesh position={[0, -0.01, 0.493]}>
        <planeGeometry args={[1.54, 0.95]} />
        <meshPhysicalMaterial
          map={faceTexture}
          roughness={0.14}
          metalness={0.12}
          clearcoat={0.95}
          clearcoatRoughness={0.08}
        />
      </mesh>

      {/* Side Cooling Intake Louvers */}
      {[-0.855, 0.855].map((x, sIdx) => (
        <group key={sIdx} position={[x, -0.05, 0]}>
          {[-0.18, -0.06, 0.06, 0.18].map((y, gIdx) => (
            <RoundedBox key={gIdx} args={[0.025, 0.045, 0.56]} radius={0.008} position={[0, y, 0]}>
              <meshStandardMaterial color="#0f172a" roughness={0.65} />
            </RoundedBox>
          ))}
        </group>
      ))}

      {/* itel Emergency LED Torch Bar */}
      {!isEcoFlow && !isBluetti && (
        <RoundedBox args={[0.44, 0.06, 0.02]} radius={0.015} position={[0, 0.42, 0.494]}>
          <meshStandardMaterial
            color="#fef9c3"
            emissive="#fef08a"
            emissiveIntensity={acOutputOn ? 1.5 : 0.08}
          />
        </RoundedBox>
      )}

      {/* 4 Rubber Anti-Slip Pads */}
      {[
        [-0.65, -0.56, 0.34],
        [0.65, -0.56, 0.34],
        [-0.65, -0.56, -0.34],
        [0.65, -0.56, -0.34],
      ].map(([x, y, z], i) => (
        <mesh key={i} position={[x, y, z]}>
          <cylinderGeometry args={[0.07, 0.08, 0.04, 16]} />
          <meshStandardMaterial color="#111827" roughness={0.9} />
        </mesh>
      ))}
    </group>
  );
}
