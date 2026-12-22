"use client";

import React, { useEffect, useMemo } from "react";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { SolarSystemSku } from "@/lib/brands";
import {
  buildLithiumBatteryTexture,
  buildWallInverterTexture,
} from "./brandTextures";

interface ChassisProps {
  sku: SolarSystemSku;
  acOutputOn: boolean;
}

/**
 * Form Factor 3: WALL_HYBRID (Beveled Felicity IVEM + LPBF / Growatt SPF / itel / SMS)
 * Mounted on an architectural warm-plaster & vertical oak slat feature wall with
 * curved heavy-gauge red/black DC bus cables connecting inverter to lithium bank.
 */
export function WallHybridChassis({ sku, acOutputOn }: ChassisProps) {
  const isDualBattery = sku.batteryWh >= 9000;
  const isGrowatt = sku.brandId === "growatt";
  const isSms = sku.brandId === "sms";

  const inverterTex = useMemo(
    () => buildWallInverterTexture(sku, acOutputOn),
    [sku, acOutputOn]
  );
  const batteryTex = useMemo(
    () => buildLithiumBatteryTexture(sku, acOutputOn),
    [sku, acOutputOn]
  );

  // Realistic curved red (+) & black (-) DC cables connecting Inverter -> Lithium Battery
  const { redBusGeo, blackBusGeo } = useMemo(() => {
    const rCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.14, 1.48, -0.06),
      new THREE.Vector3(-0.22, 1.32, 0.02),
      new THREE.Vector3(-0.14, 1.18, -0.04),
    ]);
    const bCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.14, 1.48, -0.06),
      new THREE.Vector3(0.22, 1.32, 0.02),
      new THREE.Vector3(0.14, 1.18, -0.04),
    ]);
    return {
      redBusGeo: new THREE.TubeGeometry(rCurve, 20, 0.026, 12, false),
      blackBusGeo: new THREE.TubeGeometry(bCurve, 20, 0.026, 12, false),
    };
  }, []);

  useEffect(() => {
    return () => {
      inverterTex.dispose();
      batteryTex.dispose();
      redBusGeo.dispose();
      blackBusGeo.dispose();
    };
  }, [inverterTex, batteryTex, redBusGeo, blackBusGeo]);

  return (
    <group position={[0, 0, 0.28]}>
      {/* Architectural Warm Plaster Wall */}
      <RoundedBox
        args={[2.75, 2.8, 0.1]}
        radius={0.03}
        position={[0, 1.4, -0.34]}
        receiveShadow
        castShadow
      >
        <meshStandardMaterial color="#eae6dc" roughness={0.88} metalness={0.02} />
      </RoundedBox>

      {/* Architectural Vertical Warm Oak Slats (Left & Right Accents) */}
      {[-1.22, -1.1, -0.98, 0.98, 1.1, 1.22].map((sx, idx) => (
        <mesh key={idx} position={[sx, 1.4, -0.275]} castShadow receiveShadow>
          <boxGeometry args={[0.06, 2.66, 0.04]} />
          <meshStandardMaterial color="#b48a5a" roughness={0.68} />
        </mesh>
      ))}

      {/* TOP: Beveled Hybrid MPPT Inverter Unit */}
      <group position={[0, 2.06, -0.08]}>
        <RoundedBox
          args={[1.1, 1.16, 0.36]}
          radius={0.045}
          smoothness={4}
          castShadow
          receiveShadow
        >
          <meshPhysicalMaterial
            color={isSms ? "#1e293b" : isGrowatt ? "#e5e7eb" : "#f8fafc"}
            roughness={0.28}
            metalness={0.22}
            clearcoat={0.45}
            clearcoatRoughness={0.2}
          />
        </RoundedBox>

        {/* High-Res Glossy Inverter Front Faceplate */}
        <mesh position={[0, 0, 0.183]}>
          <planeGeometry args={[1.03, 1.09]} />
          <meshPhysicalMaterial
            map={inverterTex}
            roughness={0.18}
            metalness={0.1}
            clearcoat={0.85}
            clearcoatRoughness={0.1}
          />
        </mesh>

        {/* Precision Side Aluminum Cooling Heatsink Fins */}
        {[-0.56, 0.56].map((x, sIdx) => (
          <group key={sIdx} position={[x, 0, -0.02]}>
            {[-0.32, -0.16, 0, 0.16, 0.32].map((y, fIdx) => (
              <RoundedBox key={fIdx} args={[0.03, 0.08, 0.24]} radius={0.006} position={[0, y, 0]}>
                <meshStandardMaterial color="#334155" metalness={0.78} roughness={0.28} />
              </RoundedBox>
            ))}
          </group>
        ))}

        {/* Bottom AC/PV Conduit Glands */}
        {[-0.32, -0.14, 0.14, 0.32].map((x, i) => (
          <mesh key={i} position={[x, -0.6, 0]}>
            <cylinderGeometry args={[0.036, 0.036, 0.08, 16]} />
            <meshStandardMaterial color="#475569" metalness={0.7} roughness={0.25} />
          </mesh>
        ))}

        {/* Growatt ShineWiFi-F Dongle */}
        {isGrowatt && (
          <RoundedBox args={[0.11, 0.22, 0.06]} radius={0.015} position={[0.42, -0.69, 0.04]} castShadow>
            <meshPhysicalMaterial color="#f8fafc" roughness={0.25} clearcoat={0.5} />
          </RoundedBox>
        )}
      </group>

      {/* Realistic Curved Heavy-Gauge Red (+) & Black (-) DC Bus Cables */}
      <mesh geometry={redBusGeo} castShadow>
        <meshStandardMaterial color="#dc2626" roughness={0.38} />
      </mesh>
      <mesh geometry={blackBusGeo} castShadow>
        <meshStandardMaterial color="#18181b" roughness={0.42} />
      </mesh>

      {/* BOTTOM: Beveled LiFePO4 Lithium Wall/Floor Battery Pack(s) */}
      {(isDualBattery ? [-0.62, 0.62] : [0]).map((offsetX, idx) => (
        <group key={idx} position={[offsetX, 0.62, -0.06]}>
          <RoundedBox
            args={[1.15, 1.16, 0.38]}
            radius={0.045}
            smoothness={4}
            castShadow
            receiveShadow
          >
            <meshPhysicalMaterial
              color="#f5f5f2"
              roughness={0.26}
              metalness={0.2}
              clearcoat={0.5}
              clearcoatRoughness={0.18}
            />
          </RoundedBox>

          {/* High-Res Glossy Lithium Battery Faceplate */}
          <mesh position={[0, 0, 0.193]}>
            <planeGeometry args={[1.08, 1.09]} />
            <meshPhysicalMaterial
              map={batteryTex}
              roughness={0.18}
              metalness={0.1}
              clearcoat={0.85}
              clearcoatRoughness={0.1}
            />
          </mesh>

          {/* Side DC Circuit Breaker Toggle */}
          <RoundedBox args={[0.045, 0.14, 0.09]} radius={0.01} position={[0.585, 0.28, 0.04]}>
            <meshStandardMaterial color="#111827" roughness={0.45} />
          </RoundedBox>

          {/* Matte Steel Base Plinth */}
          <RoundedBox args={[1.2, 0.065, 0.44]} radius={0.015} position={[0, -0.6, 0]}>
            <meshStandardMaterial color="#1e293b" roughness={0.65} metalness={0.4} />
          </RoundedBox>
        </group>
      ))}
    </group>
  );
}
