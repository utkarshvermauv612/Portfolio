"use client";

import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface FloatingCodePanelsProps {
  reduceMotion?: boolean;
}

export function FloatingCodePanels({ reduceMotion = false }: FloatingCodePanelsProps) {
  const panelsRef = useRef<THREE.Group>(null);
  const time = useRef(0);

  const panelData = useMemo(
    () => [
      { pos: [-1.8, 1.2, -0.5] as [number, number, number], rot: [0, 0.3, 0] as [number, number, number], size: [0.6, 0.4] as [number, number], color: "#FF7138", opacity: 0.15 },
      { pos: [1.6, 1.5, -0.8] as [number, number, number], rot: [0, -0.2, 0] as [number, number, number], size: [0.5, 0.35] as [number, number], color: "#8B5CF6", opacity: 0.12 },
      { pos: [-1.4, -0.2, -1.2] as [number, number, number], rot: [0.1, 0.1, 0] as [number, number, number], size: [0.45, 0.3] as [number, number], color: "#10B981", opacity: 0.1 },
      { pos: [1.9, -0.5, -0.6] as [number, number, number], rot: [-0.05, -0.15, 0] as [number, number, number], size: [0.55, 0.4] as [number, number], color: "#F59E0B", opacity: 0.13 },
    ],
    []
  );

  useFrame((_, delta) => {
    if (reduceMotion) return;
    time.current += delta;

    if (panelsRef.current) {
      panelsRef.current.children.forEach((panel, i) => {
        const data = panelData[i];
        if (!data) return;

        panel.position.set(
          data.pos[0] + Math.sin(time.current * 0.5 + i) * 0.04,
          data.pos[1] + Math.cos(time.current * 0.4 + i * 1.2) * 0.03,
          data.pos[2] + Math.sin(time.current * 0.3 + i * 0.8) * 0.02
        );

        panel.rotation.set(
          data.rot[0] + Math.sin(time.current * 0.6 + i) * 0.02,
          data.rot[1] + Math.cos(time.current * 0.5 + i) * 0.02,
          data.rot[2]
        );
      });
    }
  });

  return (
    <group ref={panelsRef}>
      {panelData.map((data, i) => (
        <mesh key={i} position={data.pos} rotation={data.rot} castShadow receiveShadow>
          <boxGeometry args={[data.size[0], data.size[1], 0.02]} />
          <meshStandardMaterial
            color={data.color}
            transparent
            opacity={data.opacity}
            metalness={0.0}
            roughness={0.1}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
}