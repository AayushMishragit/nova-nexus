import React, { useEffect, useRef, useState } from "react";

export default function BackgroundEffects() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [radarAngle, setRadarAngle] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      setMousePosition({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Animate tactical radar sweeps to mimic active headquarters scans
  useEffect(() => {
    let animationFrameId: number;
    const updateRadar = () => {
      setRadarAngle((prev) => (prev + 0.4) % 360);
      animationFrameId = requestAnimationFrame(updateRadar);
    };
    animationFrameId = requestAnimationFrame(updateRadar);
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <div id="bg-root" ref={containerRef} className="fixed inset-0 -z-50 overflow-hidden bg-[#020205] select-none">
      {/* Dynamic Multiverse Portal energy pulse behind content */}
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-700 opacity-70"
        style={{
          background: `radial-gradient(700px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(139, 92, 246, 0.08) 0%, rgba(6, 182, 212, 0.04) 40%, rgba(239, 68, 68, 0.01) 70%, transparent 100%)`,
        }}
      />

      {/* Cybernetic Command Grid Overlay */}
      <div 
        id="bg-grid-overlay"
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_50%,#000_70%,transparent_100%)]"
      />

      {/* Futuristic Tactical Dot Matrix Indicator Layer */}
      <div 
        className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(rgba(0,242,255,0.45)_1px,transparent_1px)] bg-[size:1.5rem_1.5rem]"
      />

      {/* Holographic Multiverse Orbital Rings (Mystical circular portal energy) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85vw] h-[85vw] max-w-[900px] max-h-[900px] opacity-[0.07] pointer-events-none">
        {/* Outer Circular Ring with tick marks */}
        <div className="absolute inset-0 rounded-full border border-dashed border-cyan-400 animate-[spin_120s_linear_infinite]" />
        {/* Medial Hexagonal rotating core */}
        <div className="absolute inset-[10%] rounded-full border border-purple-500 animate-[spin_80s_linear_infinite_reverse] before:content-[''] before:absolute before:inset-0 before:border-2 before:border-dotted before:border-purple-400 before:rounded-full" />
        {/* Inner high-speed alignment ring */}
        <div className="absolute inset-[25%] rounded-full border-2 border-indigo-500/40 animate-[spin_40s_linear_infinite]" />
        {/* Center glowing element */}
        <div className="absolute inset-[40%] rounded-full bg-gradient-to-tr from-cyan-500/10 via-purple-500/5 to-transparent blur-md" />
      </div>

      {/* Ambient Tactical Radar Sweep line sweeping across */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110vw] h-[110vw] max-w-[1240px] max-h-[1240px] pointer-events-none opacity-[0.035]"
        style={{
          background: `conic-gradient(from ${radarAngle}deg, rgba(6, 182, 212, 0.45) 0deg, rgba(6, 182, 212, 0.05) 90deg, transparent 180deg)`,
          borderRadius: '50%'
        }}
      />

      {/* Neon Glitch Floating Dim Accents */}
      <div className="absolute top-12 left-[15%] w-72 h-72 bg-purple-600/10 rounded-full blur-[90px] animate-[pulse_12s_infinite_alternate]" />
      <div className="absolute bottom-24 right-[10%] w-[450px] h-[450px] bg-cyan-600/5 rounded-full blur-[130px] animate-[pulse_9s_infinite_alternate]" />
      <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-red-600/5 rounded-full blur-[100px] animate-[pulse_14000ms_infinite_alternate]" />

      {/* Cyber Noise Dust Canvas Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.02] pointer-events-none mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Tactical Headquarters Coordinates & Grid telemetry sidebar lines */}
      <div className="absolute bottom-10 left-10 hidden xl:flex flex-col gap-1 font-mono text-[8px] text-gray-700 tracking-wider">
        <span>HQ_SYS_PORTAL: READY</span>
        <span>LATENCY_SYNC: 12MS</span>
        <span>ANTIGRAV_ENERGY: ACTIVE</span>
      </div>

      <div className="absolute top-10 right-10 hidden xl:flex flex-col gap-1 font-mono text-[8px] text-gray-700 tracking-wider text-right">
        <span>SECTOR: GRID_7_SOL</span>
        <span>SECURITY_LEVEL: CLASSIFIED_CLASS_4</span>
        <span>INTEL_ENGINE: GEMINI_3.5_FLASH</span>
      </div>
    </div>
  );
}
