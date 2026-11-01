"use client";

import React, { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface LaptopProps {
  reduceMotion?: boolean;
}

export function Laptop({ reduceMotion = false }: LaptopProps) {
  const groupRef = useRef<THREE.Group>(null);
  const screenRef = useRef<THREE.Mesh>(null);
  const time = useRef(0);

  useFrame((state, delta) => {
    if (reduceMotion) return;
    time.current += delta * 0.3;

    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(time.current * 0.4) * 0.08;
      groupRef.current.rotation.x = Math.cos(time.current * 0.3) * 0.03;
      groupRef.current.position.y = Math.sin(time.current * 0.5) * 0.02;
    }

    if (screenRef.current) {
      screenRef.current.rotation.x = -0.15 + Math.sin(time.current * 0.7) * 0.02;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.15, 0]}>
      {/* Laptop Base */}
      <mesh
        castShadow
        receiveShadow
        position={[0, -0.4, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <boxGeometry args={[2.2, 0.08, 1.5]} />
        <meshStandardMaterial
          color="#1A1C23"
          metalness={0.3}
          roughness={0.4}
        />
      </mesh>

      {/* Laptop Base - bottom chamfer */}
      <mesh
        castShadow
        receiveShadow
        position={[0, -0.44, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <boxGeometry args={[2.25, 0.02, 1.55]} />
        <meshStandardMaterial color="#15171D" metalness={0.5} roughness={0.3} />
      </mesh>

      {/* Screen */}
      <group position={[0, 0.35, -0.15]}>
        {/* Screen bezel */}
        <mesh castShadow receiveShadow position={[0, 0, 0.04]}>
          <boxGeometry args={[1.9, 1.2, 0.05]} />
          <meshStandardMaterial color="#14161B" metalness={0.2} roughness={0.5} />
        </mesh>

        {/* Screen glass */}
        <mesh castShadow receiveShadow position={[0, 0, 0.066]}>
          <boxGeometry args={[1.82, 1.12, 0.01]} />
          <meshPhysicalMaterial
            color="#0A0C12"
            metalness={0.0}
            roughness={0.05}
            transmission={0.95}
            thickness={0.01}
            ior={1.5}
          />
        </mesh>

        {/* Screen content - rendered via HTML overlay in parent */}
        <mesh ref={screenRef} position={[0, 0, 0.068]}>
          <planeGeometry args={[1.78, 1.08]} />
          <meshBasicMaterial color="#0A0C12" transparent opacity={0.01} />
        </mesh>

        {/* Camera notch */}
        <mesh position={[0, 0.52, 0.07]}>
          <cylinderGeometry args={[0.04, 0.04, 0.02, 8]} />
          <meshStandardMaterial color="#0D0E13" metalness={0.4} roughness={0.3} />
        </mesh>
      </group>

      {/* Hinge */}
      <mesh position={[0, -0.2, -0.7]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 2.2, 12]} />
        <meshStandardMaterial color="#2A2E3B" metalness={0.6} roughness={0.2} />
      </mesh>

      {/* Keyboard indication */}
      <mesh position={[0, -0.36, 0.1]} rotation={[-Math.PI / 2, 0, 0]}>
        <boxGeometry args={[1.8, 0.01, 0.8]} />
        <meshStandardMaterial
          color="#1E2027"
          metalness={0.1}
          roughness={0.6}
          transparent
          opacity={0.6}
        />
      </mesh>

      {/* Trackpad */}
      <mesh position={[0, -0.37, 0.5]} rotation={[-Math.PI / 2, 0, 0]}>
        <boxGeometry args={[0.6, 0.005, 0.4]} />
        <meshStandardMaterial color="#1E2027" metalness={0.2} roughness={0.4} />
      </mesh>

      {/* Keyboard keys subtle */}
      <mesh position={[0, -0.355, 0.1]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.75, 0.75]} />
        <meshBasicMaterial
          color="#14161B"
          transparent
          opacity={0.3}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Subtle glowing accent strip on base */}
      <mesh position={[0, -0.38, -0.72]} rotation={[-Math.PI / 2, 0, 0]}>
        <boxGeometry args={[1.2, 0.005, 0.02]} />
        <meshBasicMaterial
          color="#FF7138"
          transparent
          opacity={0.4}
        />
      </mesh>
    </group>
  );
}