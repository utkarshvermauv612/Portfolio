"use client";

import React, { useRef, useEffect, useState, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, OrbitControls, PerspectiveCamera } from "@react-three/drei";
import * as THREE from "three";
import { Laptop } from "./Laptop";
import { FloatingCodePanels } from "./FloatingCodePanels";
import { AmbientParticles } from "./AmbientParticles";

export function HeroScene() {
  const [mounted, setMounted] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    setMounted(true);
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setReduceMotion(e.matches);
    mediaQuery.addEventListener?.("change", handler);
    return () => mediaQuery.removeEventListener?.("change", handler);
  }, []);

  if (!mounted) {
    return (
      <div className="relative w-full h-full min-h-[500px] bg-[#0B0C10] flex items-center justify-center">
        <div className="text-center text-[#A1A1AA]">
          <div className="w-12 h-12 border-2 border-[#FF7138] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-sm">Loading 3D scene...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full min-h-[550px]">
      <Canvas
        camera={{ position: [0, 0.8, 3.2], fov: 45 }}
        gl={{
          antialias: true,
          alpha: true,
          preserveDrawingBuffer: false,
          powerPreference: "high-performance",
        }}
        className="w-full h-full"
      >
        <color attach="background" args={["#0B0C10"]} />
        <PerspectiveCamera makeDefault position={[0, 0.8, 3.2]} fov={45} />

        {/* Soft ambient lighting */}
        <ambientLight intensity={0.6} color="#FFFFFF" />
        <directionalLight position={[2, 4, 2]} intensity={1.2} color="#FFF5E6" castShadow />
        <directionalLight position={[-2, 2, -1]} intensity={0.5} color="#8B5CF6" />
        <hemisphereLight color="#FFF5E6" groundColor="#1A1A2E" intensity={0.4} />

        {/* Scene objects */}
        <Laptop reduceMotion={reduceMotion} />
        <FloatingCodePanels reduceMotion={reduceMotion} />
        <AmbientParticles reduceMotion={reduceMotion} />

        {/* Orbit controls for desktop exploration */}
        {!reduceMotion && (
          <OrbitControls
            enablePan={false}
            enableZoom={false}
            maxPolarAngle={Math.PI / 2 - 0.1}
            minPolarAngle={0.15}
            maxAzimuthAngle={0.3}
            minAzimuthAngle={-0.3}
            enableDamping
            dampingFactor={0.05}
            autoRotate={false}
          />
        )}
      </Canvas>

      {/* CSS Overlay UI Panels */}
      <FloatingUIPanels reduceMotion={reduceMotion} />
    </div>
  );
}

function FloatingUIPanels({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
      {/* Panel 1 - Top left */}
      <div className={`absolute left-4 top-8 w-64 ${reduceMotion ? "opacity-100" : "opacity-0 animate-in fade-in slide-in-from-left-4 duration-700 delay-500"}`}>
        <div className="bg-[#191C24]/80 backdrop-blur-sm border border-[#2A2E3B] rounded-xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
              <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
              <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
            </div>
            <span className="text-xs text-[#A1A1AA] font-mono">editor.main.tsx</span>
          </div>
          <pre className="text-[10px] text-[#E5E7EB] font-mono leading-relaxed overflow-hidden">
{`export const Hero = () => (
  return (
    <Canvas>
      <Laptop />
      <CodePanels />
    </Canvas>
  );
);`}
          </pre>
        </div>
      </div>

      {/* Panel 2 - Top right */}
      <div className={`absolute right-4 top-16 w-56 ${reduceMotion ? "opacity-100" : "opacity-0 animate-in fade-in slide-in-from-right-4 duration-700 delay-700"}`}>
        <div className="bg-[#191C24]/80 backdrop-blur-sm border border-[#2A2E3B] rounded-xl p-3">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-[#FF7138] animate-pulse" />
            <span className="text-xs text-[#FF7138] font-medium">LIVE PREVIEW</span>
          </div>
          <div className="space-y-1 text-[10px] text-[#A1A1AA] font-mono">
            <div className="flex justify-between"><span>Compiled</span><span className="text-[#27C93F]">✓</span></div>
            <div className="flex justify-between"><span>HMR</span><span className="text-[#FF7138]">Active</span></div>
            <div className="flex justify-between"><span>Bundle</span><span className="text-[#8B5CF6]">247 KB</span></div>
          </div>
        </div>
      </div>

      {/* Panel 3 - Bottom left */}
      <div className={`absolute left-4 bottom-8 w-48 ${reduceMotion ? "opacity-100" : "opacity-0 animate-in fade-in slide-in-from-left-4 duration-700 delay-900"}`}>
        <div className="bg-[#191C24]/80 backdrop-blur-sm border border-[#2A2E3B] rounded-xl p-3">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-[#8B5CF6]" />
            <span className="text-xs text-[#8B5CF6] font-medium">TERMINAL</span>
          </div>
          <div className="space-y-1 text-[10px] text-[#A1A1AA] font-mono">
            <div>{">"} npm run dev</div>
            <div className="text-[#27C93F]">✓ Ready on localhost:3000</div>
            <div>{">"} Build portfolio</div>
            <div className="text-[#FF7138]">✓ Production build</div>
          </div>
        </div>
      </div>

      {/* Panel 4 - Bottom right floating */}
      <div className={`absolute right-4 bottom-16 w-52 ${reduceMotion ? "opacity-100" : "opacity-0 animate-in fade-in slide-in-from-right-4 duration-700 delay-1100"}`}>
        <div className="bg-[#191C24]/80 backdrop-blur-sm border border-[#2A2E3B] rounded-xl p-3">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-[#10B981]" />
            <span className="text-xs text-[#10B981] font-medium">DEPLOY STATUS</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-20 h-2 bg-[#2A2E3B] rounded-full overflow-hidden">
              <div className="w-full h-full bg-gradient-to-r from-[#FF7138] to-[#8B5CF6] rounded-full" />
            </div>
            <span className="text-xs text-white font-medium">100%</span>
          </div>
        </div>
      </div>

      {/* Subtle decorative line elements */}
      <div className="absolute top-1/2 left-4 w-1 h-24 bg-gradient-to-b from-[#FF7138] to-transparent opacity-30" />
      <div className="absolute top-1/2 right-4 w-1 h-24 bg-gradient-to-b from-[#8B5CF6] to-transparent opacity-30" />
    </div>
  );
}