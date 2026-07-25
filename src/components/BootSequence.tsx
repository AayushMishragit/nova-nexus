import React, { useState, useEffect } from "react";
import { Terminal, Shield, Cpu, Lock, ChevronRight, Zap } from "lucide-react";

interface BootSequenceProps {
  onComplete: () => void;
}

const BOOT_LOGS = [
  "DECRYPTING PRIMARY HQ ROOT KEY...",
  "RESOLVING SPACE-TIME MULTIVERSE COORDINATES [GRID_7_SOL]...",
  "ESTABLISHING CRYPTOGRAPHIC SHIELD DEFENSE...",
  "REHYDRATING HIGH-FIDELITY WEB INTERFACE SYSTEMS...",
  "MOUNTING SECURE ROLE-BASED DIRECTORY ACCESS...",
  "SYNCHRONIZING TRUCK HAI FRONTEND METRICS MODULES...",
  "CONNECTING NOVA NEXUS AI CORE TO CHAT TERMINAL...",
  "DECRYPT-SEQUENCE COMPILED SUCCESSFULLY.",
];

export default function BootSequence({ onComplete }: BootSequenceProps) {
  const [logs, setLogs] = useState<string[]>([]);
  const [percent, setPercent] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // Increment loading percent
    const percentTimer = setInterval(() => {
      setPercent(prev => {
        if (prev >= 100) {
          clearInterval(percentTimer);
          return 100;
        }
        return prev + 2;
      });
    }, 45);

    // Stream tactical boot logs
    let logIndex = 0;
    const logInterval = setInterval(() => {
      if (logIndex < BOOT_LOGS.length) {
        setLogs(prev => [...prev, BOOT_LOGS[logIndex]]);
        logIndex++;
      } else {
        clearInterval(logInterval);
      }
    }, 380);

    return () => {
      clearInterval(percentTimer);
      clearInterval(logInterval);
    };
  }, []);

  const handleEnter = () => {
    setVisible(false);
    setTimeout(onComplete, 400); // Allow fade-out animation
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#010103] p-4 font-mono select-none overflow-hidden transition-all duration-500 ease-out">
      {/* Outer abstract grid overlays */}
      <div className="absolute inset-0 bg-[#00F2FF]/[0.01] bg-[radial-gradient(#00f2ff_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none opacity-40" />

      {/* Futuristic Reactor Core circle behind the box */}
      <div className="absolute h-96 w-96 rounded-full border border-dashed border-cyan-500/10 animate-[spin_60s_linear_infinite] scale-150 opacity-60 pointer-events-none flex items-center justify-center">
        <div className="absolute h-[80%] w-[80%] rounded-full border border-dotted border-purple-500/10 animate-[spin_30s_linear_infinite_reverse]" />
      </div>

      {/* Main Terminal Shell Card */}
      <div className="relative w-full max-w-xl rounded-3xl border border-cyan-500/20 bg-[#040409]/95 p-6 md:p-8 shadow-[0_0_80px_rgba(0,242,255,0.12)] backdrop-blur-3xl animate-in zoom-in-95 duration-400">
        
        {/* Sleek retro corners of physical control panels */}
        <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-cyan-400 rounded-tl-lg" />
        <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-purple-500 rounded-tr-lg" />
        <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-red-500 rounded-bl-lg" />
        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-cyan-400 rounded-br-lg" />

        <div className="flex items-center justify-between border-b border-cyan-500/10 pb-4 mb-5">
          <div className="flex items-center gap-2.5">
            <Shield className="h-5 w-5 text-cyan-400 animate-pulse" />
            <div>
              <h2 className="text-xs font-black tracking-widest text-[#f3f4f6]">AAYUSH COMMAND GATEWAY</h2>
              <p className="text-[8px] text-gray-500 tracking-wider">RESTRICTED TO RECRUITING CORES</p>
            </div>
          </div>
          <div className="flex h-1 gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
            <span className="h-1.5 w-1.5 rounded-full bg-yellow-400" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#00F2FF] animate-ping" />
          </div>
        </div>

        {/* Live Logs console trace */}
        <div className="space-y-2.5 h-44 overflow-y-auto mb-6 scrollbar-thin scrollbar-thumb-white/5 text-[10px] text-gray-400 border-b border-white/[0.03] pb-4 select-text">
          <div className="text-[10px] font-bold text-[#00F2FF]">
            &gt; INITIATING CLASSIFIED BOOT SEQUENCE SYST...
          </div>
          {logs.map((log, i) => (
            <div key={i} className="flex gap-2 items-center leading-relaxed">
              <span className="text-purple-400 font-bold font-mono">◇</span>
              <p className="tracking-wide">{log}</p>
            </div>
          ))}
          {percent < 100 && (
            <div className="text-cyan-400 flex items-center gap-1.5 animate-pulse">
              <span>&gt; RUNNING_PORTAL_OVERLOOKS_ALIGNMENT</span>
              <span className="animate-ping font-black">_</span>
            </div>
          )}
        </div>

        {/* Segmented reactor loader meters */}
        <div className="space-y-2 mb-6">
          <div className="flex justify-between items-center text-[10px] text-gray-500">
            <span className="font-bold">AUTHENTICATION COMPLETENESS:</span>
            <span className="text-[#00F2FF] font-black">{percent}%</span>
          </div>
          <div className="h-3 w-full bg-[#080814] rounded-md border border-cyan-500/10 p-[1.5px] overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-500 rounded-sm transition-all duration-100 relative"
              style={{ width: `${percent}%` }}
            >
              <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(255,255,255,0.15)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.15)_50%,rgba(255,255,255,0.15)_75%,transparent_75%,transparent)] bg-[size:10px_10px]" />
            </div>
          </div>
        </div>

        {/* Reactor Entrance Activation Switch */}
        <div className="flex items-center justify-between">
          <span className="text-[8px] text-gray-600 font-mono tracking-tight uppercase">SECURE PORTAL CHANNELS ACTIVE</span>
          <button
            onClick={handleEnter}
            className={`flex items-center gap-2 rounded px-6 py-3 font-mono text-xs font-black uppercase tracking-widest transition-all cursor-pointer ${
              percent >= 100
                ? "bg-gradient-to-r from-[#00F2FF] to-[#7000FF] text-white shadow-[0_0_25px_rgba(0,242,255,0.5)] animate-bounce"
                : "bg-white/5 border border-white/10 text-gray-400 hover:bg-white/10 hover:text-white"
            }`}
          >
            <span>{percent >= 100 ? "ENTER HEADQUARTERS" : "BYPASS OVERRIDE"}</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

      </div>
    </div>
  );
}
