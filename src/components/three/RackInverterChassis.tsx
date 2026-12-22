"use client";

import React, { useEffect, useMemo } from "react";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { SolarSystemSku } from "@/lib/brands";
import {
  buildRackInverterTexture,
  buildTubularBatteryTexture,
} from "./brandTextures";

interface ChassisProps {
  sku: SolarSystemSku;
  acOutputOn: boolean;
}

/**
 * Form Factor 4: RACK_INVERTER (Beveled Luminous EcoVolt/Cruze, SMS, Prag Tubular & Gel)
 */
export function RackInverterChassis({ sku, acOutputOn }: ChassisProps) {
  const isLuminous = sku.brandId === "luminous";
  const isPrag = sku.brandId === "prag";
  const isGel = sku.chemistry === "GEL";

  const inverterTex = useMemo(
    () => buildRackInverterTexture(sku, acOutputOn),
    [sku, acOutputOn]
  );
  const batteryTex = useMemo(() => buildTubularBatteryTexture(sku), [sku]);

  // Curved copper inter-battery jumper cable
  const jumperGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.2, 0.84, 0.15),
      new THREE.Vector3(0, 0.92, 0.19),
      new THREE.Vector3(0.2, 0.84, 0.15),
    ]);
    return new THREE.TubeGeometry(curve, 18, 0.022, 10, false);
  }, []);

  useEffect(() => {
    return () => {
      inverterTex.dispose();
      batteryTex.dispose();
      jumperGeo.dispose();
    };
  }, [inverterTex, batteryTex, jumperGeo]);

  const batteryCount =
    sku.voltageSystem === 48 ? 4 : sku.voltageSystem === 24 ? 2 : 1;

  const rackWidth = batteryCount >= 2 ? 1.82 : 1.12;
  const rackHeight = batteryCount === 4 ? 2.15 : 1.4;

  const batteryPositions: [number, number, number][] =
    batteryCount === 1
      ? [[0, 0.44, 0]]
      : batteryCount === 2
      ? [
          [-0.42, 0.44, 0],
          [0.42, 0.44, 0],
        ]
      : [
          [-0.42, 0.44, 0],
          [0.42, 0.44, 0],
          [-0.42, 1.32, 0],
          [0.42, 1.32, 0],
        ];

  return (
    <group position={[0, 0, 0.28]}>
      {/* Powder-Coated Steel Rack Frame Pillars */}
      {[
        [-rackWidth / 2, rackHeight / 2, 0.36],
        [rackWidth / 2, rackHeight / 2, 0.36],
        [-rackWidth / 2, rackHeight / 2, -0.36],
        [rackWidth / 2, rackHeight / 2, -0.36],
      ].map(([x, y, z], idx) => (
        <RoundedBox key={idx} args={[0.06, rackHeight, 0.06]} radius={0.01} position={[x, y, z]} castShadow>
          <meshStandardMaterial color="#1e293b" metalness={0.75} roughness={0.32} />
        </RoundedBox>
      ))}

      {/* Shelves */}
      <RoundedBox args={[rackWidth + 0.06, 0.05, 0.78]} radius={0.01} position={[0, 0.08, 0]} receiveShadow>
        <meshStandardMaterial color="#334155" metalness={0.65} roughness={0.35} />
      </RoundedBox>
      {batteryCount === 4 && (
        <RoundedBox args={[rackWidth + 0.06, 0.05, 0.78]} radius={0.01} position={[0, 0.96, 0]} receiveShadow>
          <meshStandardMaterial color="#334155" metalness={0.65} roughness={0.35} />
        </RoundedBox>
      )}
      <RoundedBox args={[rackWidth + 0.08, 0.06, 0.8]} radius={0.012} position={[0, rackHeight, 0]} receiveShadow>
        <meshStandardMaterial color="#334155" metalness={0.65} roughness={0.35} />
      </RoundedBox>

      {/* Beveled Tall 220Ah Tubular / 200Ah Gel Batteries */}
      {batteryPositions.map(([x, y, z], idx) => (
        <group key={idx} position={[x, y, z]}>
          <RoundedBox args={[0.68, 0.68, 0.56]} radius={0.035} smoothness={4} castShadow receiveShadow>
            <meshPhysicalMaterial
              color={isGel ? "#272d38" : "#f8fafc"}
              roughness={0.34}
              clearcoat={0.35}
            />
          </RoundedBox>

          <mesh position={[0, 0, 0.283]}>
            <planeGeometry args={[0.62, 0.62]} />
            <meshPhysicalMaterial map={batteryTex} roughness={0.32} clearcoat={0.4} />
          </mesh>

          <RoundedBox args={[0.7, 0.065, 0.58]} radius={0.018} position={[0, 0.36, 0]}>
            <meshPhysicalMaterial
              color={isLuminous ? "#dc2626" : sku.brandAccentHex}
              roughness={0.32}
              clearcoat={0.45}
            />
          </RoundedBox>

          {!isGel &&
            [-0.2, -0.12, -0.04, 0.04, 0.12, 0.2].map((fx, fIdx) => (
              <mesh key={fIdx} position={[fx, 0.41, -0.08]}>
                <cylinderGeometry args={[0.018, 0.018, 0.055, 12]} />
                <meshPhysicalMaterial color="#16a34a" roughness={0.2} clearcoat={0.8} />
              </mesh>
            ))}

          <mesh position={[-0.22, 0.42, 0.15]}>
            <cylinderGeometry args={[0.032, 0.032, 0.08, 16]} />
            <meshStandardMaterial color="#dc2626" metalness={0.5} roughness={0.28} />
          </mesh>
          <mesh position={[0.22, 0.42, 0.15]}>
            <cylinderGeometry args={[0.032, 0.032, 0.08, 16]} />
            <meshStandardMaterial color="#0f172a" metalness={0.5} roughness={0.28} />
          </mesh>
        </group>
      ))}

      {/* Curved Copper Inter-Battery Jumper */}
      {batteryCount >= 2 && (
        <mesh geometry={jumperGeo} castShadow>
          <meshStandardMaterial color="#b45309" metalness={0.9} roughness={0.22} />
        </mesh>
      )}

      {/* TOP-MOUNTED Beveled Pure Sine Wave Inverter */}
      <group position={[0, rackHeight + 0.31, 0]}>
        <RoundedBox args={[1.2, 0.56, 0.68]} radius={0.04} smoothness={4} castShadow receiveShadow>
          <meshPhysicalMaterial
            color={isLuminous ? "#f1f5f9" : isPrag ? "#e2e8f0" : "#1e293b"}
            roughness={0.28}
            metalness={0.28}
            clearcoat={0.45}
          />
        </RoundedBox>

        <mesh position={[0, 0, 0.343]}>
          <planeGeometry args={[1.13, 0.5]} />
          <meshPhysicalMaterial
            map={inverterTex}
            roughness={0.18}
            metalness={0.1}
            clearcoat={0.85}
            clearcoatRoughness={0.1}
          />
        </mesh>
      </group>
    </group>
  );
}
