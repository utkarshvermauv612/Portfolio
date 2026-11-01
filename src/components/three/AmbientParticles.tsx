"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface AmbientParticlesProps {
  reduceMotion?: boolean;
  count?: number;
}

export function AmbientParticles({ reduceMotion = false, count = 80 }: AmbientParticlesProps) {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const velocities = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const radius = 2.5 + Math.random() * 2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      arr[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) + 0.5;
      arr[i * 3 + 2] = radius * Math.cos(phi);

      const colorChoice = Math.random();
      if (colorChoice < 0.4) {
        colors[i * 3] = 1;
        colors[i * 3 + 1] = 0.44 + Math.random() * 0.3;
        colors[i * 3 + 2] = 0.1 + Math.random() * 0.15;
      } else if (colorChoice < 0.7) {
        colors[i * 3] = 0.5 + Math.random() * 0.2;
        colors[i * 3 + 1] = 0.3 + Math.random() * 0.3;
        colors[i * 3 + 2] = 0.9 + Math.random() * 0.1;
      } else {
        colors[i * 3] = 0.8 + Math.random() * 0.2;
        colors[i * 3 + 1] = 0.8 + Math.random() * 0.2;
        colors[i * 3 + 2] = 0.8 + Math.random() * 0.2;
      }

      sizes[i] = 0.5 + Math.random() * 1.5;

      velocities[i * 3] = (Math.random() - 0.5) * 0.02;
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.015;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.02;
    }

    return { positions: arr, colors, sizes, velocities };
  }, [count]);

  useFrame((_, delta) => {
    if (reduceMotion || !pointsRef.current) return;

    const posAttr = pointsRef.current.geometry.attributes.position;
    const velAttr = pointsRef.current.geometry.attributes.velocity;
    const posArr = posAttr.array as Float32Array;
    const velArr = velAttr.array as Float32Array;

    for (let i = 0; i < count; i++) {
      posArr[i * 3] += velArr[i * 3] * delta * 60;
      posArr[i * 3 + 1] += velArr[i * 3 + 1] * delta * 60 + Math.sin(Date.now() * 0.001 + i) * 0.0002;
      posArr[i * 3 + 2] += velArr[i * 3 + 2] * delta * 60;

      const dist = Math.sqrt(
        posArr[i * 3] ** 2 +
          (posArr[i * 3 + 1] - 0.5) ** 2 +
          posArr[i * 3 + 2] ** 2
      );
      if (dist > 5) {
        const radius = 2 + Math.random() * 1.5;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        posArr[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
        posArr[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) + 0.5;
        posArr[i * 3 + 2] = radius * Math.cos(phi);
      }
    }

    posAttr.needsUpdate = true;
    pointsRef.current.rotation.y += delta * 0.02;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions.positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[positions.colors, 3]}
        />
        <bufferAttribute
          attach="attributes-size"
          args={[positions.sizes, 1]}
        />
        <bufferAttribute
          attach="attributes-velocity"
          args={[positions.velocities, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        sizeAttenuation
        vertexColors
        transparent
        opacity={0.6}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}