"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { ChassisFormFactor } from "@/lib/brands";
import { buildSolarPanelCellTexture } from "./studioTextures";

interface SolarArrayMeshProps {
  panelCount: number;
  panelWatts: number;
  formFactor: ChassisFormFactor;
}

const TILT = 0.42; // ~24 deg optimal Nigerian solar tilt
const RAIL_OFFSET_Z = 0.32;
const RAIL_UNDER_Y = -0.048;

/**
 * Photorealistic 1–8 Monocrystalline Half-Cut Solar Panel Array
 * Precision-engineered mounting rails, ground legs, underside IP68 PV Combiner Box,
 * and curved red/black PV cables routed cleanly from the combiner box into the
 * hardware's exact PV input port.
 */
export function SolarArrayMesh({
  panelCount,
  formFactor,
}: SolarArrayMeshProps) {
  const pulse1Ref = useRef<THREE.Mesh>(null);
  const pulse2Ref = useRef<THREE.Mesh>(null);
  const pulse3Ref = useRef<THREE.Mesh>(null);

  const count = Math.max(1, Math.min(8, panelCount));

  const cellTexture = useMemo(() => buildSolarPanelCellTexture(), []);
  useEffect(() => {
    return () => {
      cellTexture.dispose();
    };
  }, [cellTexture]);

  const sinT = Math.sin(TILT);
  const cosT = Math.cos(TILT);

  // Exact world position of the Row 1 underside IP68 Combiner Box (attached to rear rail at x=0)
  const combinerY = 0.66 + RAIL_OFFSET_Z * sinT + RAIL_UNDER_Y * cosT - 0.04;
  const combinerZ = -1.78 - RAIL_OFFSET_Z * cosT + RAIL_UNDER_Y * sinT;

  // Curved PV positive (red) and negative (black) cables anchored directly inside
  // the solar combiner box and terminating inside the active hardware unit's PV input.
  const { redCurve, blackCurve, redTubeGeo, blackTubeGeo } = useMemo(() => {
    // Hardware destination per form factor
    const endRed =
      formFactor === "PORTABLE_BRIEFCASE"
        ? new THREE.Vector3(-0.78, 1.04, 0.4) // Left side Red (+) terminal
        : formFactor === "WALL_HYBRID"
        ? new THREE.Vector3(-0.32, 1.46, 0.2) // Bottom-left PV conduit gland on inverter
        : formFactor === "RACK_INVERTER"
        ? new THREE.Vector3(-0.18, 1.48, 0.08) // Rear of top rack inverter
        : new THREE.Vector3(-0.14, 0.45, -0.14); // Rear of All-in-One power station

    const endBlack =
      formFactor === "PORTABLE_BRIEFCASE"
        ? new THREE.Vector3(-0.78, 0.86, 0.4) // Left side Black (-) terminal
        : formFactor === "WALL_HYBRID"
        ? new THREE.Vector3(-0.14, 1.46, 0.2) // Bottom PV conduit gland
        : formFactor === "RACK_INVERTER"
        ? new THREE.Vector3(0.18, 1.48, 0.08) // Rear of top rack inverter
        : new THREE.Vector3(0.14, 0.45, -0.14); // Rear of All-in-One power station

    const midRed =
      formFactor === "PORTABLE_BRIEFCASE"
        ? new THREE.Vector3(-0.92, 0.06, -0.45)
        : new THREE.Vector3(-0.24, 0.04, -0.58);

    const midBlack =
      formFactor === "PORTABLE_BRIEFCASE"
        ? new THREE.Vector3(-0.88, 0.06, -0.42)
        : new THREE.Vector3(0.24, 0.04, -0.58);

    const rCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.045, combinerY, combinerZ),
      new THREE.Vector3(-0.08, 0.16, combinerZ + 0.25),
      midRed,
      endRed,
    ]);
    const bCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.045, combinerY, combinerZ),
      new THREE.Vector3(0.08, 0.16, combinerZ + 0.25),
      midBlack,
      endBlack,
    ]);

    return {
      redCurve: rCurve,
      blackCurve: bCurve,
      redTubeGeo: new THREE.TubeGeometry(rCurve, 36, 0.017, 10, false),
      blackTubeGeo: new THREE.TubeGeometry(bCurve, 36, 0.017, 10, false),
    };
  }, [combinerY, combinerZ, formFactor]);

  useEffect(() => {
    return () => {
      redTubeGeo.dispose();
      blackTubeGeo.dispose();
    };
  }, [redTubeGeo, blackTubeGeo]);

  // Organize panels into 1 row (<=4) or 2 rows (5-8)
  const rowsData = useMemo(() => {
    const perRow = count <= 4 ? count : Math.ceil(count / 2);
    const totalRows = count <= 4 ? 1 : 2;
    const spacingX = 0.85;
    const spacingZ = 1.28;

    const rows: {
      rowIdx: number;
      yCenter: number;
      zCenter: number;
      panelXs: number[];
      railWidth: number;
    }[] = [];

    for (let r = 0; r < totalRows; r++) {
      const itemsInRow = r === totalRows - 1 ? count - r * perRow : perRow;
      const panelXs: number[] = [];
      for (let c = 0; c < itemsInRow; c++) {
        panelXs.push((c - (itemsInRow - 1) / 2) * spacingX);
      }
      rows.push({
        rowIdx: r,
        yCenter: 0.66 + r * 0.18,
        zCenter: -1.78 - r * spacingZ,
        panelXs,
        railWidth: Math.max(0.76, (itemsInRow - 1) * spacingX + 0.72),
      });
    }
    return rows;
  }, [count]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const refs = [pulse1Ref, pulse2Ref, pulse3Ref];
    refs.forEach((ref, idx) => {
      if (!ref.current) return;
      const phase = (t * 0.55 + idx / 3) % 1;
      const pt = (idx % 2 === 0 ? redCurve : blackCurve).getPointAt(phase);
      ref.current.position.copy(pt);
    });
  });

  return (
    <group>
      {rowsData.map((row) => {
        const yFront = row.yCenter - RAIL_OFFSET_Z * sinT + RAIL_UNDER_Y * cosT;
        const zFront = row.zCenter + RAIL_OFFSET_Z * cosT + RAIL_UNDER_Y * sinT;

        const yRear = row.yCenter + RAIL_OFFSET_Z * sinT + RAIL_UNDER_Y * cosT;
        const zRear = row.zCenter - RAIL_OFFSET_Z * cosT + RAIL_UNDER_Y * sinT;

        const baseDepth = Math.abs(zFront - zRear) + 0.08;
        const baseMidZ = (zFront + zRear) / 2;

        const legXs =
          row.panelXs.length === 1
            ? [-0.26, 0.26]
            : [
                row.panelXs[0] - 0.2,
                row.panelXs[row.panelXs.length - 1] + 0.2,
                ...(row.panelXs.length >= 3 ? [0] : []),
              ];

        return (
          <group key={row.rowIdx}>
            {/* Tilted Row Group: Panels + Underside Aluminum Rails */}
            <group position={[0, row.yCenter, row.zCenter]} rotation={[TILT, 0, 0]}>
              <mesh position={[0, RAIL_UNDER_Y, RAIL_OFFSET_Z]} castShadow>
                <boxGeometry args={[row.railWidth, 0.04, 0.045]} />
                <meshStandardMaterial color="#cbd5e1" metalness={0.85} roughness={0.22} />
              </mesh>
              <mesh position={[0, RAIL_UNDER_Y, -RAIL_OFFSET_Z]} castShadow>
                <boxGeometry args={[row.railWidth, 0.04, 0.045]} />
                <meshStandardMaterial color="#cbd5e1" metalness={0.85} roughness={0.22} />
              </mesh>

              {row.panelXs.map((px, pIdx) => (
                <group key={pIdx} position={[px, 0, 0]}>
                  <RoundedBox
                    args={[0.8, 0.045, 1.16]}
                    radius={0.012}
                    smoothness={3}
                    castShadow
                    receiveShadow
                  >
                    <meshStandardMaterial
                      color="#e2e8f0"
                      metalness={0.88}
                      roughness={0.22}
                    />
                  </RoundedBox>

                  <mesh position={[0, 0.024, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                    <planeGeometry args={[0.74, 1.1]} />
                    <meshPhysicalMaterial
                      map={cellTexture}
                      roughness={0.12}
                      metalness={0.2}
                      clearcoat={1}
                      clearcoatRoughness={0.08}
                      reflectivity={0.95}
                    />
                  </mesh>
                </group>
              ))}
            </group>

            {/* Row 1 Underside IP68 PV Combiner Box (Anchors PV Cables Cleanly) */}
            {row.rowIdx === 0 && (
              <RoundedBox
                args={[0.2, 0.1, 0.14]}
                radius={0.015}
                position={[0, combinerY, combinerZ]}
                castShadow
              >
                <meshStandardMaterial color="#1e293b" roughness={0.5} metalness={0.3} />
              </RoundedBox>
            )}

            {/* Precision Ground Support Legs Terminating Exactly Under the Rails */}
            {legXs.map((lx, lIdx) => (
              <group key={lIdx}>
                <mesh position={[lx, yFront / 2, zFront]} castShadow>
                  <boxGeometry args={[0.042, Math.max(0.1, yFront), 0.042]} />
                  <meshStandardMaterial color="#64748b" metalness={0.78} roughness={0.28} />
                </mesh>
                <mesh position={[lx, yRear / 2, zRear]} castShadow>
                  <boxGeometry args={[0.042, Math.max(0.1, yRear), 0.042]} />
                  <meshStandardMaterial color="#64748b" metalness={0.78} roughness={0.28} />
                </mesh>
                <mesh position={[lx, 0.02, baseMidZ]} receiveShadow castShadow>
                  <boxGeometry args={[0.05, 0.036, baseDepth]} />
                  <meshStandardMaterial color="#475569" metalness={0.75} roughness={0.32} />
                </mesh>
              </group>
            ))}
          </group>
        );
      })}

      {/* Realistic Curved Insulated PV Cables (Red + / Black -) */}
      <mesh geometry={redTubeGeo} castShadow>
        <meshStandardMaterial color="#dc2626" roughness={0.42} />
      </mesh>
      <mesh geometry={blackTubeGeo} castShadow>
        <meshStandardMaterial color="#18181b" roughness={0.45} />
      </mesh>

      {/* Animated Solar Energy Pulses Gliding Along the Curved PV Cables */}
      {[pulse1Ref, pulse2Ref, pulse3Ref].map((ref, i) => (
        <mesh key={i} ref={ref}>
          <sphereGeometry args={[0.038, 14, 14]} />
          <meshStandardMaterial
            color="#fb923c"
            emissive="#ea580c"
            emissiveIntensity={2.6}
          />
        </mesh>
      ))}
    </group>
  );
}
