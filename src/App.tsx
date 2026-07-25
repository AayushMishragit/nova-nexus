import React, { useState, useEffect } from "react";
import { Sparkles, Terminal, Activity, MessageSquare, Menu, Command, Cpu } from "lucide-react";
import BackgroundEffects from "./components/BackgroundEffects";
import Navbar from "./components/Navbar";
import CommandPalette from "./components/CommandPalette";
import NovaNexus from "./components/NovaNexus";
import BootSequence from "./components/BootSequence";
import { HomePage, AboutPage, ProjectsPage, ProjectDetailPage, ExperiencePage, ContactPage } from "./components/Pages";

export default function App() {
  // Navigation sync
  const [currentRoute, setCurrentRoute] = useState("/");
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isNexusOpen, setIsNexusOpen] = useState(false);
  const [istClock, setIstClock] = useState("");
  const [isBootCompleted, setIsBootCompleted] = useState(false);

  // Sync state with address bar path
  useEffect(() => {
    const handleLocationChange = () => {
      const path = window.location.pathname || "/";
      setCurrentRoute(path);
    };

    // Initial check
    handleLocationChange();

    window.addEventListener("popstate", handleLocationChange);
    return () => window.removeEventListener("popstate", handleLocationChange);
  }, []);

  // Custom Navigation function that updates history state without reloading the document
  const navigateTo = (route: string) => {
    window.history.pushState(null, "", route);
    setCurrentRoute(route);
    // Scroll to top
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Live Kolkata Time Zone format (IST)
  useEffect(() => {
    const updateIstClock = () => {
      const timeString = new Date().toLocaleTimeString("en-US", {
        timeZone: "Asia/Kolkata",
        hour12: false,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
      });
      setIstClock(timeString);
    };

    updateIstClock();
    const interval = setInterval(updateIstClock, 1000);
    return () => clearInterval(interval);
  }, []);

  // Capture global Ctrl+K triggers to launch interactive navigator
  useEffect(() => {
    const handleGlobalKeys = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setIsCommandPaletteOpen(prev => !prev);
      }
    };
    window.addEventListener("keydown", handleGlobalKeys);
    return () => window.removeEventListener("keydown", handleGlobalKeys);
  }, []);

  // Render Page Content based on current URL path
  const renderPageContent = () => {
    if (currentRoute === "/") {
      return <HomePage onNavigate={navigateTo} onOpenNexus={() => setIsNexusOpen(true)} />;
    }
    if (currentRoute === "/about") {
      return <AboutPage />;
    }
    if (currentRoute === "/projects") {
      return <ProjectsPage onNavigate={navigateTo} />;
    }
    if (currentRoute === "/projects/unievent") {
      return <ProjectDetailPage projectId="unievent" onNavigate={navigateTo} />;
    }
    if (currentRoute === "/projects/atlasdesk") {
      return <ProjectDetailPage projectId="atlasdesk" onNavigate={navigateTo} />;
    }
    if (currentRoute === "/projects/nova-nexus") {
      return <ProjectDetailPage projectId="nova-nexus" onNavigate={navigateTo} />;
    }
    if (currentRoute === "/experience") {
      return <ExperiencePage />;
    }
    if (currentRoute === "/contact") {
      return <ContactPage />;
    }

    // Default Fallback
    return <HomePage onNavigate={navigateTo} onOpenNexus={() => setIsNexusOpen(true)} />;
  };

  return (
    <div className="relative min-h-screen text-gray-200 overflow-x-hidden pb-32">
      {/* Immersive cinematic startup boot sequence */}
      {!isBootCompleted && (
        <BootSequence onComplete={() => setIsBootCompleted(true)} />
      )}

      {/* Immersive Cinematic Background */}
      <BackgroundEffects />

      {/* Floating Glass navigation header */}
      <Navbar
        currentRoute={currentRoute}
        onNavigate={navigateTo}
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
      />

      {/* Main Dynamic Viewports Central Container */}
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 mt-10 md:mt-14 max-w-5xl">
        {renderPageContent()}
      </main>

      {/* Dynamic Floating AI Orb / Trigger button */}
      <div 
        id="nexus-floating-orb"
        onClick={() => setIsNexusOpen(true)}
        className="fixed bottom-6 right-6 z-40 group cursor-pointer"
        title="Consult AI Agent Nova Nexus"
      >
        <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-tr from-[#00F2FF] to-[#7000FF] p-[1.5px] transition-all hover:scale-110 shadow-[0_0_30px_rgba(0,242,255,0.4)] hover:shadow-[0_0_40px_rgba(112,0,255,0.6)] animate-[pulse_3s_infinite]">
          <div className="flex h-full w-full items-center justify-center rounded-full bg-[#050510] transition-colors group-hover:bg-[#070714]">
            <Cpu className="h-6 w-6 text-cyan-400 group-hover:text-[#00F2FF] transition-all group-hover:rotate-45" />
          </div>
          {/* Diagnostic Pulse dots */}
          <span className="absolute -top-1 -left-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-400"></span>
          </span>
          {/* Quick HUD Hover prompt */}
          <span className="absolute right-16 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg border border-cyan-500/30 bg-black/85 px-3 py-1.5 font-mono text-[9px] text-cyan-300 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none tracking-widest font-bold">
            TALK TO NOVA NEXUS AI
          </span>
        </div>
      </div>

      {/* Futuristic Command Palette Container overlay */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onNavigate={navigateTo}
      />

      {/* Glassmorphism Operating AI Assistant Modal modal */}
      <NovaNexus
        onNavigate={navigateTo}
        isOpen={isNexusOpen}
        onClose={() => setIsNexusOpen(false)}
      />

      {/* Persistent Premium System Footer */}
      <footer className="absolute bottom-0 left-0 right-0 border-t border-cyan-500/10 bg-[#030308]/90 backdrop-blur-md px-6 py-6 font-mono text-[9px] text-gray-500 select-none">
        <div className="mx-auto max-w-5xl flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <span className="text-[8px] bg-cyan-950/40 border border-cyan-500/20 text-[#00F2FF] px-2 py-0.5 rounded uppercase font-bold">SYSLOG_CONSOLE: ONLINE</span>
            <span>MULTIVERSE_HEADQUARTERS_COMMAND_ONLINE</span>
          </div>

          <div className="flex items-center gap-4 leading-none">
            <div className="flex gap-3 text-gray-600 font-bold uppercase text-[8px] tracking-wide">
              <span className="hover:text-white transition-colors">Vite</span>
              <span className="hover:text-white transition-colors">Yarn</span>
              <span className="hover:text-white transition-colors">Gemini</span>
              <span className="hover:text-white transition-colors">React 18</span>
            </div>
            
            <div className="w-px h-3 bg-white/10" />

            <div className="flex items-center gap-2">
              <span className="text-gray-600 uppercase font-black text-[8px]">IST TIME:</span>
              <span className="text-gray-300 font-bold tracking-widest">{istClock || "22:45:09"}</span>
              <span className="text-[#00F2FF] font-bold">GMT+5:30</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
