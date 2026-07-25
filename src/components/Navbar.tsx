import React, { useState, useEffect } from "react";
import { Terminal, User, FolderGit2, Briefcase, Mail, Command, Menu, X, Shield, Activity } from "lucide-react";

interface NavbarProps {
  currentRoute: string;
  onNavigate: (route: string) => void;
  onOpenCommandPalette: () => void;
}

export default function Navbar({ currentRoute, onNavigate, onOpenCommandPalette }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [latency, setLatency] = useState(12);

  const navItems = [
    { label: "GATEWAY", route: "/", icon: Terminal },
    { label: "DOSSIER", route: "/about", icon: User },
    { label: "MODULES", route: "/projects", icon: FolderGit2 },
    { label: "EXPERIENCE", route: "/experience", icon: Briefcase },
    { label: "UPLINK", route: "/contact", icon: Mail },
  ];

  // Micro jitter simulator for latency to feel like actual active telemetry scanning
  useEffect(() => {
    const interval = setInterval(() => {
      setLatency(prev => Math.max(8, Math.min(18, prev + (Math.random() > 0.5 ? 1 : -1))));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleNavClick = (route: string) => {
    onNavigate(route);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-4 z-40 w-full px-4 sm:px-6 md:px-8 select-none">
      <div className="mx-auto max-w-5xl">
        <div className="relative flex h-14 items-center justify-between rounded-full border border-cyan-500/10 bg-[#040409]/80 px-4 py-2 backdrop-blur-3xl shadow-[0_0_40px_rgba(0,242,255,0.06)]">
          
          {/* Logo Brand / System Signature */}
          <div 
            id="nav-logo" 
            onClick={() => handleNavClick("/")}
            className="flex cursor-pointer items-center gap-2 font-mono text-sm tracking-widest text-white hover:opacity-90 transition-all"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-cyan-400 via-purple-500 to-red-500 p-[1.5px] shadow-[0_0_15px_rgba(6,182,212,0.4)]">
              <div className="flex h-full w-full items-center justify-center rounded-full bg-[#030307]">
                <Shield className="h-4 w-4 text-cyan-400 animate-pulse" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-black text-xs tracking-widest text-[#f3f4f6] font-display-system uppercase">AAYUSH.SYS</span>
              <span className="text-[7px] text-purple-400 font-mono tracking-tighter uppercase">CLASSIFIED COMMAND V.3</span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentRoute === item.route || (item.route === "/projects" && currentRoute.startsWith("/projects/"));
              return (
                <button
                  id={`nav-item-${item.label.toLowerCase()}`}
                  key={item.route}
                  onClick={() => handleNavClick(item.route)}
                  className={`group relative flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[10px] font-bold tracking-wider transition-all duration-300 ${
                    isActive
                      ? "text-cyan-400 bg-cyan-950/20 border border-cyan-500/20 shadow-[0_0_15px_rgba(6,182,212,0.1)]"
                      : "text-gray-400 hover:text-white border border-transparent"
                  }`}
                >
                  <Icon className={`h-3 w-3 transition-transform duration-300 group-hover:scale-110 ${isActive ? 'text-cyan-400' : 'text-gray-500'}`} />
                  {item.label}

                  {/* Active Indicator Multiverse energy spot */}
                  {isActive && (
                    <span className="absolute -bottom-[1px] left-1/2 -translate-x-1/2 h-[2.5px] w-4 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action Widgets (Ctrl+K Search shortcut & Systems Orb trigger) */}
          <div className="flex items-center gap-3">
            <div className="hidden lg:flex items-center gap-1.5 font-mono text-[9px] text-[#00F2FF]/60 border border-cyan-500/10 rounded-full px-3 py-1 bg-cyan-950/5">
              <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
              <span>HQ SYNC: {latency}MS</span>
            </div>

            <button
              id="cmd-palette-btn"
              onClick={onOpenCommandPalette}
              className="hidden sm:flex items-center gap-1.5 rounded-full border border-cyan-500/25 bg-cyan-950/20 px-3 py-1 font-mono text-[9px] text-cyan-300 hover:text-white hover:border-cyan-400 transition-all cursor-pointer font-bold tracking-wider"
              title="Open command suite (Ctrl + K)"
            >
              <Command className="h-3 w-3 text-[#00F2FF]" />
              <span>PORTAL_COMPASS</span>
              <kbd className="rounded bg-white/5 px-1 pb-0.5 text-[8px] text-cyan-400/70">⌘K</kbd>
            </button>

            {/* Mobile Toggle */}
            <button
              id="nav-mobile-toggle"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-cyan-500/20 bg-cyan-950/15 text-gray-400 hover:text-white transition-all md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Flyout Menu */}
        {mobileOpen && (
          <div className="mt-2 rounded-3xl border border-cyan-500/20 bg-[#040409]/95 p-4 backdrop-blur-3xl shadow-[0_20px_50px_rgba(0,242,255,0.15)] md:hidden animate-in fade-in slide-in-from-top-4 duration-300">
            <div className="flex flex-col gap-1.5">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentRoute === item.route || (item.route === "/projects" && currentRoute.startsWith("/projects/"));
                return (
                  <button
                    key={item.route}
                    onClick={() => handleNavClick(item.route)}
                    className={`flex items-center gap-3 rounded-2xl px-4 py-3.5 font-mono text-xs font-bold tracking-wider transition-all ${
                      isActive
                        ? "text-cyan-300 bg-cyan-950/40 border border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.15)]"
                        : "text-gray-400 hover:text-white border border-transparent"
                    }`}
                  >
                    <Icon className="h-4 w-4 text-cyan-400" />
                    <span className="grow text-left">{item.label}</span>
                    {isActive && <div className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(6,182,212,1)]" />}
                  </button>
                );
              })}

              <button
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCommandPalette();
                }}
                className="flex items-center gap-3 rounded-2xl px-4 py-3.5 font-mono text-xs text-[#00F2FF] bg-purple-950/20 border border-purple-500/30 mt-2"
              >
                <Command className="h-4 w-4 text-purple-400" />
                <span className="text-left font-bold uppercase">Multiverse Navigation Compass</span>
                <span className="text-[10px] text-purple-400/60 border border-purple-500/30 px-1 rounded ml-auto">⌘K</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
