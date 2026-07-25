import React, { useState, useEffect } from "react";
import { 
  Terminal, Send, ArrowRight, ExternalLink, Calendar, Award, 
  GraduationCap, CheckCircle2, ChevronRight, Filter, Shield, 
  Server, Box, Sparkles, AlertCircle, Mail, Phone, Link2, 
  MapPin, Code, Cpu, Layers, RefreshCw, CpuIcon, Radio, Eye, Lock
} from "lucide-react";
import { BIOGRAPHY, PROJECTS, SKILL_GROUPS, EXPERIENCE } from "../data/portfolioData";
import { Project } from "../types";

// ==========================================
// 1. HOME LANDING PAGE SPEC
// ==========================================
export function HomePage({ onNavigate, onOpenNexus }: { onNavigate: (r: string) => void, onOpenNexus: () => void }) {
  const [typedTitle, setTypedTitle] = useState("");
  const titleText = "NOVA NEXUS MULTIVERSE COMMAND ENVIRONMENT";

  useEffect(() => {
    let index = 0;
    setTypedTitle("");
    const interval = setInterval(() => {
      if (index < titleText.length) {
        setTypedTitle((prev) => prev + titleText.charAt(index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 40);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-16 py-4 md:py-10 animate-in fade-in slide-in-from-bottom-8 duration-700">
      
      {/* Cinematic Main Sanctuary Block */}
      <section className="relative flex flex-col items-center justify-center text-center max-w-4xl mx-auto px-4 min-h-[55vh] py-8">
        
        {/* Mysterious Background Hologram Portal Ring Behind Hero Title */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full border border-cyan-500/10 pointer-events-none scale-150 opacity-50">
          <div className="absolute inset-0 rounded-full border border-dashed border-purple-500/20 animate-[spin_50s_linear_infinite]" />
          <div className="absolute inset-10 rounded-full border-2 border-dotted border-rose-500/10 animate-[spin_30s_linear_infinite_reverse]" />
        </div>

        {/* Tactical Verification Badge */}
        <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-[#080811] border border-cyan-500/20 rounded-full mb-8 relative shadow-[0_0_20px_rgba(0,242,255,0.1)]">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00F2FF] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00F2FF]"></span>
          </span>
          <span className="font-mono text-[9px] font-extrabold uppercase tracking-[0.2em] text-[#00F2FF]">
            CLASSIFIED_ACCESS: VERIFIED_GUEST
          </span>
        </div>

        {/* Hero Oversized Kinetic Headings */}
        <h1 className="font-display-system text-4xl sm:text-6xl md:text-8xl font-black tracking-tight leading-[0.85] mb-6 text-white uppercase select-none">
          AAYUSH MISHRA <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-rose-500 to-purple-500">
            {typedTitle || "TACTICAL CONSOLE"}
          </span>
          <span className="animate-ping text-[#00F2FF] font-light">|</span>
        </h1>

        {/* Immersive Cinematic Atmosphere Subtext */}
        <p className="text-sm md:text-base text-gray-400 max-w-2xl mb-12 leading-relaxed font-light font-sans">
          Stepping into an advanced intelligence sanctuary. Synchronizing client-privileged directories, fluid dual-mode custom interfaces, and modular backend API routers engineered on the frontier of React & Gemini AI.
        </p>

        {/* Headquarters CTA Actions */}
        <div className="flex flex-wrap items-center justify-center gap-5 z-10">
          <button
            onClick={() => onNavigate("/projects")}
            className="group relative flex items-center gap-3 bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-mono text-xs font-black uppercase tracking-widest px-8 py-4.5 rounded-sm hover:scale-105 hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] transition-all duration-300 cursor-pointer"
          >
            <span>DECRYPT FILES</span>
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1.5 transition-transform" />
          </button>

          <button
            onClick={onOpenNexus}
            className="flex items-center gap-3 border border-purple-500/30 bg-[#080710]/90 text-purple-300 font-mono text-xs font-bold uppercase tracking-widest px-8 py-4.5 rounded-sm hover:bg-purple-950/20 hover:border-purple-400/60 transition-all duration-300 cursor-pointer shadow-[0_0_20px_rgba(139,92,246,0.15)]"
          >
            <Cpu className="h-4 w-4 text-[#7000FF] animate-spin [animation-duration:10s]" />
            <span>Consult Guardian AI</span>
          </button>
        </div>

      </section>

      {/* 2. Rotating Multiverse Core Metrics HUD Dashboard */}
      <section className="mx-auto max-w-5xl px-4 md:px-0">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 rounded-3xl border border-cyan-500/10 bg-[#040409]/80 p-6 backdrop-blur-3xl shadow-[inset_0_0_24px_rgba(0,242,255,0.02)]">
          
          <div className="flex flex-col gap-1 border-r border-[#1a1a2e] pr-4 relative overflow-hidden group">
            <span className="font-mono text-[9px] text-gray-500 uppercase tracking-widest">TACTICAL LAB ROLES</span>
            <span className="font-display-system text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-cyan-300">02 INTERNS</span>
            <span className="font-mono text-[8px] text-[#00F2FF] uppercase mt-1">Truck Hai / Amenses</span>
            <div className="absolute right-2 bottom-2 font-mono text-[20px] text-white/[0.02] font-black pointer-events-none">ROLE_01</div>
          </div>

          <div className="flex flex-col gap-1 border-r border-[#1a1a2e] pr-4 pl-0 sm:pl-4 relative overflow-hidden">
            <span className="font-mono text-[9px] text-gray-500 uppercase tracking-widest">ACADEMIC INTEL</span>
            <span className="font-display-system text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-purple-300">CSE MAJOR</span>
            <span className="font-mono text-[8px] text-purple-400 uppercase mt-1">CDGI B.Tech (2023–2027)</span>
            <div className="absolute right-2 bottom-2 font-mono text-[20px] text-white/[0.02] font-black pointer-events-none">SYS_CO</div>
          </div>

          <div className="flex flex-col gap-1 border-r border-[#1a1a2e] pr-4 pl-0 md:pl-4 relative overflow-hidden">
            <span className="font-mono text-[9px] text-gray-500 uppercase tracking-widest">WEAPONRY STABLES</span>
            <span className="font-display-system text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-rose-300">04 CORE</span>
            <span className="font-mono text-[8px] text-rose-400 uppercase mt-1">React, Node, Mongo, Python</span>
            <div className="absolute right-2 bottom-2 font-mono text-[20px] text-white/[0.02] font-black pointer-events-none">SEC_D</div>
          </div>

          <div className="flex flex-col gap-1 pl-0 md:pl-4 relative overflow-hidden">
            <span className="font-mono text-[9px] text-gray-500 uppercase tracking-widest">ACTIVE PORTAL SYNC</span>
            <span className="font-display-system text-xl font-bold text-white flex items-center gap-1.5 mt-0.5">
              INDORE, MP
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,1)]" />
            </span>
            <span className="font-mono text-[8px] text-emerald-400 uppercase tracking-widest mt-1">GMT +5:30 ACTIVE</span>
            <div className="absolute right-2 bottom-2 font-mono text-[20px] text-white/[0.02] font-black pointer-events-none">LOC_H</div>
          </div>

        </div>
      </section>

      {/* 3. Classified Modules Archive (Projects Showcase grid) */}
      <section className="mx-auto max-w-5xl px-4 md:px-0 space-y-8">
        <div className="flex items-end justify-between border-b border-[#1a1a2e] pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-1 text-[10px] text-rose-500 font-mono tracking-widest">◆ ◆ ◆ TACTICAL LOGS</span>
            </div>
            <h2 className="font-display-system text-2xl font-black text-white uppercase tracking-wider">CLASSIFIED HARDWARE MODULES</h2>
          </div>
          <button
            onClick={() => onNavigate("/projects")}
            className="flex items-center gap-1 font-mono text-[10px] text-[#00F2FF] hover:underline hover:text-white transition-all font-extrabold uppercase tracking-widest"
          >
            <span>DECRYPT OVERALL BLUEPRINTS</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {PROJECTS.slice(0, 3).map((proj, idx) => (
            <div
              key={proj.id}
              onClick={() => onNavigate(`/projects/${proj.id}`)}
              className="group relative cursor-pointer overflow-hidden rounded-3xl border border-cyan-500/10 bg-[#04040a]/90 transition-all duration-500 hover:border-cyan-500/40 hover:shadow-[0_0_40px_rgba(0,242,255,0.12)] hover:-translate-y-1.5"
            >
              {/* Outer corners matching advanced sci-fi screens */}
              <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#00F2FF]/40 rounded-tl-md group-hover:border-[#00F2FF] transition-colors" />
              <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-purple-500/30 rounded-tr-md group-hover:border-purple-400 transition-colors" />
              <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#00F2FF]/20 rounded-bl-md" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-purple-500/20 rounded-br-md" />

              <div className="relative h-56 overflow-hidden bg-black flex items-center justify-center">
                <img
                  src={proj.bannerImage}
                  alt={proj.title}
                  className="h-full w-full object-cover transition-transform duration-700 scale-102 group-hover:scale-110 opacity-70 group-hover:opacity-100"
                />
                
                {/* Immersive overlay gradients of cyberpunk multiverse energy */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#04040a] via-transparent to-transparent opacity-90" />
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#04040a] to-transparent" />
                
                {/* Tactical Cyber Overlay indicators */}
                <span className="absolute top-4 left-4 rounded bg-[#010103]/90 border border-cyan-500/30 px-3 py-1 font-mono text-[8px] text-cyan-300 tracking-wider uppercase font-bold shadow-lg">
                  MODULE ID: 0{idx + 1}
                </span>

                <span className="absolute top-4 right-4 rounded-full bg-purple-950/80 border border-purple-500/30 px-3 py-1 font-mono text-[8px] text-purple-300">
                  {proj.category}
                </span>
              </div>

              <div className="p-6 space-y-3 relative">
                <h3 className="font-display-system text-xl font-extrabold text-white group-hover:text-[#00F2FF] transition-colors uppercase tracking-tight">
                  {proj.title}
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed font-light line-clamp-2 font-sans">
                  {proj.shortDescription}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-3">
                  {proj.technologies.slice(0, 4).map((tech, i) => (
                    <span key={i} className="rounded bg-white/[0.02] border border-white/5 px-2.5 py-0.5 font-mono text-[8px] text-gray-400 tracking-tight">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-4 mt-2 border-t border-white/[0.03] flex items-center justify-between font-mono text-[9px] text-[#00F2FF]/60 group-hover:text-cyan-300 transition-all">
                  <span>DEPLOYMENT_STATUS: STATIC_OK</span>
                  <div className="flex items-center gap-1 font-bold">
                    <span>ACCESS BLUEPRINT</span>
                    <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Neural-Network Tactical Capability Clusters (Skills list summary) */}
      <section className="mx-auto max-w-5xl px-4 md:px-0">
        <div className="text-center space-y-2 mb-10">
          <span className="font-mono text-[9px] text-purple-400 uppercase tracking-widest block">TACTICAL RECRUITER SPECS</span>
          <h2 className="font-display-system text-2xl font-black text-white uppercase tracking-tight">SYSTEM INTEGRATION CLUSTERS</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {SKILL_GROUPS.slice(0, 3).map((group, groupIdx) => (
            <div 
              key={groupIdx}
              className="rounded-3xl border border-cyan-500/15 bg-gradient-to-b from-[#06060f]/90 to-[#020204]/90 p-6 space-y-4 shadow-xl relative overflow-hidden"
            >
              {/* Subtle design hologram elements inside card */}
              <div className="absolute top-2 right-2 font-mono text-[50px] text-white/[0.01] font-black select-none leading-none pointer-events-none">
                0{groupIdx + 1}
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-400 shadow-xl shadow-purple-500/5">
                  <Cpu className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display-system text-xs font-black text-white uppercase tracking-widest">{group.category}</h3>
                  <span className="font-mono text-[8px] text-gray-500">WEAPONS INTEL</span>
                </div>
              </div>

              <div className="space-y-2.5 pt-2">
                {group.skills.map((s, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between items-center font-mono text-[9px] text-gray-400">
                      <span>{s.name}</span>
                      <span className="text-cyan-400 font-bold">{s.level}%</span>
                    </div>
                    {/* Futuristic segmented skill bars */}
                    <div className="h-1.5 w-full bg-[#0a0a14] rounded-full overflow-hidden border border-white/5 flex gap-0.5">
                      <div 
                        className="h-full bg-gradient-to-r from-cyan-400 to-indigo-500 rounded-full"
                        style={{ width: `${s.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}

// ==========================================
// 2. ABOUT DOSSIER SPEC
// ==========================================
export function AboutPage() {
  return (
    <div className="space-y-12 py-6 md:py-12 max-w-4xl mx-auto px-4 md:px-0 animate-in fade-in slide-in-from-bottom-8 duration-500">
      
      {/* Narrative Dossier Section */}
      <section className="relative rounded-3xl border border-cyan-500/10 bg-[#040409]/90 p-8 space-y-6 overflow-hidden">
        
        {/* Futuristic background vector line overlay in about panel */}
        <div className="absolute right-0 bottom-0 h-40 w-40 rounded-full border border-dotted border-cyan-500/5 scale-150 pointer-events-none animate-[pulse_8s_infinite_alternate]" />
        
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-cyan-400 to-rose-500 p-[1px] flex items-center justify-center">
            <span className="rounded-full bg-[#040409] w-full h-full flex items-center justify-center font-mono text-[10px] text-cyan-400 font-black">AM</span>
          </div>
          <div>
            <span className="font-mono text-[9px] text-[#00F2FF] uppercase tracking-widest block">IDENTIFIED PROFILE REVEALED</span>
            <h1 className="font-display-system text-2xl font-black text-white uppercase tracking-wider">AAYUSH MISHRA DOSSIER</h1>
          </div>
        </div>

        <p className="text-sm text-cyan-300 font-mono leading-relaxed pl-4 border-l border-cyan-400/30">
          "{BIOGRAPHY.aboutQuote}"
        </p>

        <p className="text-xs text-gray-400 font-light leading-relaxed whitespace-pre-wrap font-sans">
          {BIOGRAPHY.aboutStory}
        </p>

        <div className="grid md:grid-cols-2 gap-4 pt-4 border-t border-[#1a1a2e] font-mono text-[10px] text-gray-400">
          <div><span className="text-rose-400 font-bold block mb-0.5">CURRENT_MEMBER:</span> Truk Hai Internship Stack (Frontend Systems Coordinator)</div>
          <div><span className="text-cyan-400 font-bold block mb-0.5">AGILE_DISCIPLINE:</span> Amenses Engineering Internship (Agile Operations, Production Software Verification)</div>
        </div>
      </section>

      {/* Structured Chronological Achievements (Academic Trackers) */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 border-b border-[#1a1a2e] pb-2">
          <GraduationCap className="h-5 w-5 text-purple-400" />
          <h2 className="font-display-system text-base font-black text-white uppercase tracking-wider">ACADEMIC MATRIX & CODES</h2>
        </div>

        <div className="rounded-3xl border border-purple-500/10 bg-[#05050b]/90 p-6 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="font-display-system text-base font-black text-white uppercase tracking-wide">{BIOGRAPHY.education.institution}</h3>
              <p className="font-mono text-xs text-purple-300">{BIOGRAPHY.education.degree}</p>
            </div>
            <div className="text-left md:text-right">
              <span className="rounded-md bg-purple-950/40 border border-purple-500/30 px-3 py-1 font-mono text-[9px] text-purple-300 uppercase tracking-widest font-bold">
                ACTIVE CYCLE: {BIOGRAPHY.education.period}
              </span>
            </div>
          </div>
          
          <div className="pt-4 border-t border-white/[0.03] font-mono text-xs text-gray-300 flex flex-wrap gap-8">
            <div className="bg-[#090915] px-4 py-2 rounded-xl border border-white/5">
              <span className="text-gray-500 block text-[9px] uppercase tracking-wide">Aggregate Score</span> 
              <span className="font-black text-sm text-emerald-400">{BIOGRAPHY.education.aggregate}</span>
            </div>
            {BIOGRAPHY.education.scores.map((s, i) => (
              <div key={i} className="bg-[#090915] px-4 py-2 rounded-xl border border-white/5">
                <span className="text-gray-500 block text-[9px] uppercase tracking-wide">{s.exam}</span> 
                <span className="font-bold text-sm text-cyan-400">{s.score}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Holographic Interactive badging catalog */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 border-b border-[#1a1a2e] pb-2">
          <Award className="h-5 w-5 text-[#00F2FF]" />
          <h2 className="font-display-system text-base font-black text-white uppercase tracking-wider">AUTHENTICATED DIGITAL BADGES & CREDENTIALS</h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {BIOGRAPHY.certifications.map((cert, index) => (
            <div
              key={index}
              className="flex items-start gap-4 rounded-2xl border border-cyan-500/10 bg-white/[0.01] p-4.5 hover:bg-white/[0.02] hover:border-[#00F2FF]/30 transition-all group"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#00F2FF]/10 text-[#00F2FF] border border-cyan-500/30 shrink-0 group-hover:bg-[#00F2FF]/20 transition-all shadow-[0_0_15px_rgba(0,242,255,0.1)]">
                <Award className="h-4 w-4 animate-pulse" />
              </div>
              <div className="space-y-1">
                <h4 className="font-display-system text-xs font-black text-white uppercase tracking-wider leading-relaxed">{cert.name}</h4>
                <p className="font-mono text-[9px] text-[#00F2FF]/70 uppercase tracking-widest font-extrabold">VERIFYING_ISSUER: {cert.issuer}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}

// ==========================================
// 3. PROJECTS CATALOG VIEW SPEC
// ==========================================
export function ProjectsPage({ onNavigate }: { onNavigate: (r: string) => void }) {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", "Full Stack", "UI System"];

  const filteredProjects = activeCategory === "All"
    ? PROJECTS
    : PROJECTS.filter(p => p.category === activeCategory);

  return (
    <div className="space-y-10 py-6 md:py-12 max-w-5xl mx-auto px-4 md:px-0 animate-in fade-in slide-in-from-bottom-8 duration-500">
      
      {/* Search Header panel with holographic dashboard tags */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 border-b border-[#1a1a2e] pb-6">
        <div>
          <span className="font-mono text-[10px] text-purple-400 uppercase tracking-widest block font-bold mb-1">COMMAND DIRECTORIES</span>
          <h1 className="font-display-system text-3xl font-black text-white uppercase tracking-wider">WEAPONRY BLUEPRINTS</h1>
          <p className="text-xs text-gray-400 font-sans mt-1">Acquire and decrypt the multi-mode software logs curated by Aayush sir.</p>
        </div>

        {/* Filter categories widget */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 font-mono text-[9px] font-extrabold uppercase tracking-widest transition-all cursor-pointer ${
                activeCategory === cat
                  ? "bg-[#00F2FF] text-black shadow-[0_0_20px_rgba(0,242,255,0.45)]"
                  : "bg-white/[0.03] text-gray-400 hover:text-white border border-transparent hover:bg-white/[0.06]"
              }`}
            >
              <Filter className="h-3 w-3" />
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Rebuilt Multiverse Style Blueprint cards */}
      <div className="grid md:grid-cols-3 gap-6">
        {filteredProjects.map((proj, idx) => (
          <div
            key={proj.id}
            onClick={() => onNavigate(`/projects/${proj.id}`)}
            className="group cursor-pointer flex flex-col justify-between overflow-hidden rounded-3xl border border-cyan-500/10 bg-[#040409]/95 transition-all duration-300 hover:border-cyan-500/30 hover:shadow-[0_0_35px_rgba(0,242,255,0.1)] relative"
          >
            {/* Hologram details on corners */}
            <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-purple-500/30 rounded-tr-md group-hover:border-purple-400" />
            <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-cyan-500/30 rounded-bl-md" />

            <div>
              <div className="relative h-44 overflow-hidden bg-[#06060c]">
                <img
                  src={proj.bannerImage}
                  alt={proj.title}
                  className="h-full w-full object-cover transition-transform duration-500 scale-102 group-hover:scale-108 opacity-85 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#040409] via-[#040409]/30 to-transparent" />
                <span className="absolute top-3 right-3 rounded bg-[#010103]/95 border border-cyan-400/30 px-2 py-0.5 font-mono text-[8px] text-[#00F2FF] font-bold">
                  {proj.category}
                </span>

                <span className="absolute top-3 left-3 rounded-full bg-black/80 border border-white/10 px-2 py-0.5 font-mono text-[7px] text-gray-500">
                  SYS_MODULE_0{idx + 1}
                </span>
              </div>

              <div className="p-5 space-y-3">
                <h3 className="font-display-system text-base font-black text-white group-hover:text-[#00F2FF] transition-colors uppercase tracking-wide">
                  {proj.title}
                </h3>
                <p className="font-mono text-[11px] text-gray-400 leading-relaxed font-light line-clamp-3">
                  {proj.shortDescription}
                </p>
              </div>
            </div>

            <div className="p-5 pt-0">
              <div className="flex flex-wrap gap-1 mb-4 h-6 overflow-hidden">
                {proj.technologies.slice(0, 3).map((tech, i) => (
                  <span key={i} className="rounded bg-white/5 border border-white/5 px-2 py-0.5 font-mono text-[8px] text-gray-500 font-semibold uppercase">
                    {tech}
                  </span>
                ))}
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate(`/projects/${proj.id}`);
                }}
                className="flex w-full items-center justify-between rounded bg-cyan-950/20 border border-cyan-500/20 px-4 py-2.5 font-mono text-[9px] text-[#00F2FF] hover:bg-[#00F2FF]/10 hover:text-white transition-all hover:border-cyan-400/60 font-black tracking-widest uppercase"
              >
                <span>EXECUTE BLUEPRINT</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

// ==========================================
// 4. DETAILED SPECIFIC PROJECT DISCLOSURE SPEC
// ==========================================
export function ProjectDetailPage({ projectId, onNavigate }: { projectId: string; onNavigate: (r: string) => void }) {
  const project = PROJECTS.find(p => p.id === projectId);

  if (!project) {
    return (
      <div className="py-24 text-center space-y-4 max-w-md mx-auto px-4">
        <AlertCircle className="h-12 w-12 text-rose-500 mx-auto animate-bounce" />
        <h2 className="font-display-system text-xl font-bold text-white uppercase">SYSTEM DIRECTORY FAILED</h2>
        <p className="font-mono text-xs text-gray-500">The requested coordinate segment failed key structural rehydrations.</p>
        <button
          onClick={() => onNavigate("/projects")}
          className="rounded bg-[#00F2FF] text-black font-mono text-xs font-bold px-6 py-2"
        >
          Return to Showcases
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-12 py-6 md:py-12 max-w-4xl mx-auto px-4 md:px-0 animate-in fade-in slide-in-from-bottom-8 duration-500">
      
      {/* Return back header with blueprint locator */}
      <div className="flex items-center justify-between border-b border-[#1a1a2e ] pb-4">
        <button
          onClick={() => onNavigate("/projects")}
          className="flex items-center gap-1.5 font-mono text-xs text-gray-400 hover:text-[#00F2FF] transition-colors"
        >
          <ChevronRight className="h-4 w-4 rotate-180 text-cyan-400" />
          <span>EXIT ARCHIVE FILE</span>
        </button>
        <span className="font-mono text-[9px] text-gray-600">MISSION_PATH: /SECTOR_7/{project.id.toUpperCase()}</span>
      </div>

      {/* Massive Cinematic Showcase Banner */}
      <section className="relative rounded-3xl overflow-hidden border border-cyan-500/10 shadow-2xl h-80 bg-black">
        
        {/* Multiverse subtle visual HUD frames */}
        <div className="absolute top-4 left-4 font-mono text-[8px] text-white/30 tracking-wider">BLUEPRINT_SCHEMATICS_ACTIVE</div>
        <div className="absolute bottom-4 right-4 font-mono text-[8px] text-white/30 tracking-wider">GRID_SECURE_OVERPASS</div>

        <img
          src={project.bannerImage}
          alt={project.title}
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#020205] via-[#020205]/40 to-transparent" />
        
        {/* Banner Details Overlay */}
        <div className="absolute bottom-6 left-6 right-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="rounded bg-rose-950/80 border border-rose-500/30 px-3 py-1 font-mono text-[9px] text-rose-400 uppercase font-bold tracking-widest">
              {project.category}
            </span>
            <h1 className="font-display-system text-3xl md:text-5xl font-black text-white uppercase tracking-tight">
              {project.title}
            </h1>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-lg bg-[#00F2FF] text-black border border-[#00F2FF] px-4 py-2.5 hover:bg-cyan-400 transition-all font-bold shadow-[0_0_15px_rgba(0,242,255,0.4)]"
              >
                <Code className="h-4 w-4" />
                <span>UPLINK_REPOSITORY</span>
              </a>
            )}
          </div>
        </div>
      </section>

      {/* KPI stats metrics inside detailed description view */}
      {project.metrics && (
        <section className="grid grid-cols-3 gap-4 border-b border-[#1a1a2e] pb-6">
          {project.metrics.map((m, i) => (
            <div key={i} className="rounded-2xl border border-cyan-500/10 bg-[#040409]/90 p-4 text-center">
              <p className="font-mono text-[9px] text-gray-500 uppercase tracking-widest">{m.label}</p>
              <p className="font-display-system text-lg sm:text-xl font-black text-[#00F2FF] mt-1">{m.value}</p>
            </div>
          ))}
        </section>
      )}

      {/* Multiverse architecture details blocks */}
      <section className="grid md:grid-cols-3 gap-8">
        
        <div className="md:col-span-2 space-y-8">
          <div className="space-y-3">
            <h3 className="font-display-system text-sm font-black text-white uppercase tracking-widest pl-2 border-l-2 border-cyan-400">Tactical Summary</h3>
            <p className="text-xs text-gray-400 font-sans leading-relaxed whitespace-pre-wrap font-light">
              {project.description}
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-display-system text-sm font-black text-white uppercase tracking-widest pl-2 border-l-2 border-cyan-400">High-Performance Core Functions</h3>
            <div className="space-y-2">
              {project.features.map((feat, i) => (
                <div key={i} className="flex gap-3 text-xs font-mono text-gray-400 bg-white/[0.01] border border-white/5 p-3 rounded-xl hover:border-cyan-500/10 transition-colors">
                  <span className="text-[#00F2FF] font-bold">▶</span>
                  <p className="leading-relaxed font-sans">{feat}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-display-system text-sm font-black text-white uppercase tracking-widest pl-2 border-l-2 border-cyan-400">Tactical Architecture Architecture</h3>
            <div className="space-y-2.5 rounded-2xl bg-[#040409]/90 border border-cyan-500/10 p-5 shadow-inner">
              {project.architecture.map((layer, i) => (
                <div key={i} className="flex gap-3 text-xs font-mono text-gray-400 py-2 border-b border-white/5 last:border-b-0">
                  <span className="text-purple-400 font-extrabold uppercase tracking-tighter shrink-0">[LAYER_0{i+1}]</span>
                  <p className="font-sans font-light leading-relaxed">{layer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right coordinates database specifications parameters */}
        <div className="space-y-6">
          <div className="rounded-3xl border border-cyan-500/10 bg-[#040409]/95 p-5 space-y-6 shadow-xl">
            <span className="font-mono text-[9px] text-[#00F2FF] uppercase tracking-[0.2em] block font-bold border-b border-cyan-500/10 pb-2">SPECTRAL SYSTEM CODES</span>
            
            <div className="space-y-3">
              <span className="font-mono text-[9px] text-[#00F2FF]/70 block uppercase font-bold">WEAPONRY TECHNOLOGY STACK</span>
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech, i) => (
                  <span key={i} className="rounded bg-cyan-950/20 border border-cyan-500/25 px-2 py-1 font-mono text-[9px] text-cyan-300">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-white/[0.03] space-y-3">
              <span className="font-mono text-[9px] text-rose-400 block uppercase font-bold">CRITICAL DEPLOY SOLVER</span>
              <div className="space-y-2">
                {project.challenges.map((chal, i) => (
                  <div key={i} className="text-[11px] leading-relaxed font-light text-gray-400 font-sans">
                    <span className="font-bold text-rose-400 font-mono text-[9px] block">◇ SOLVER_{i+1}:</span>
                    {chal}
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-white/[0.03] space-y-3">
              <span className="font-mono text-[9px] text-[#00F2FF]/70 block uppercase font-bold">STRATEGIC MULTIVERSE MAPS</span>
              <div className="space-y-2">
                {project.futurePlans.map((plan, i) => (
                  <div key={i} className="text-[11px] leading-relaxed font-light text-gray-400 font-sans flex items-start gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shrink-0 mt-1" />
                    <span>{plan}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

      </section>

    </div>
  );
}

// ==========================================
// 5. EXPERIENCE INTERNSHIP CHRONICLES SPEC
// ==========================================
export function ExperiencePage() {
  return (
    <div className="space-y-12 py-6 md:py-12 max-w-4xl mx-auto px-4 md:px-0 animate-in fade-in slide-in-from-bottom-8 duration-500">
      
      <div>
        <span className="font-mono text-[10px] text-cyan-400 uppercase tracking-widest block font-bold mb-1">CHRONOLOGICAL DISCIPLINE</span>
        <h1 className="font-display-system text-4xl font-black text-white uppercase tracking-tight">TACTICAL LAB SESSIONS</h1>
        <p className="text-xs text-gray-400 font-sans mt-1">Review authenticated frontend engineering internships, security, and production logs.</p>
      </div>

      {/* Tactical Timeline with neon lines */}
      <div className="space-y-10 relative before:absolute before:left-3.5 before:top-4 before:bottom-4 before:w-0.5 before:bg-gradient-to-b before:from-cyan-400 before:via-purple-500 before:to-[#040409]">
        {EXPERIENCE.map((exp, index) => (
          <div key={index} className="relative pl-10 group">
            
            {/* Timeline Pulsing Circle Reactor */}
            <div className="absolute left-1.5 top-1.5 h-4 w-4 rounded-full bg-[#030307] border-2 border-cyan-400 flex items-center justify-center shadow-[0_0_15px_rgba(0,242,255,0.8)] group-hover:bg-[#00F2FF] transition-colors" />

            <div className="rounded-3xl border border-cyan-500/10 bg-[#040409]/95 p-6 space-y-4 transition-all duration-300 hover:border-cyan-500/30 hover:shadow-2xl relative overflow-hidden">
              <div className="absolute top-2 right-2 font-mono text-[16px] text-white/[0.015] font-black uppercase pointer-events-none">INTERN_{index+1}</div>
              
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                <div>
                  <span className="font-mono text-[10px] text-[#00F2FF] uppercase tracking-widest font-extrabold">{exp.period}</span>
                  <h3 className="font-display-system text-xl font-black text-white uppercase tracking-wide mt-1">{exp.role}</h3>
                  <p className="font-mono text-xs font-semibold text-gray-400 uppercase tracking-wide">{exp.company} // {exp.location}</p>
                </div>
              </div>

              <div className="space-y-2.5 pt-4 border-t border-white/[0.03]">
                {exp.highlights.map((high, i) => (
                  <div key={i} className="flex gap-2.5 text-xs font-sans text-gray-400 font-light leading-relaxed">
                    <span className="text-cyan-400 font-extrabold">▪</span>
                    <p>{high}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {exp.skillsAssociated.map((skill, i) => (
                  <span key={i} className="rounded px-2.5 py-0.5 bg-cyan-950/20 border border-cyan-500/30 font-mono text-[8px] text-[#00F2FF] font-bold">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}

// ==========================================
// 6. CONTACT DYNAMIC SECURE MESSAGE TERMINAL SPEC
// ==========================================
export function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"IDLE" | "TRANSMITTING" | "SUCCESS">("IDLE");
  const [transmitLogs, setTransmitLogs] = useState<string[]>([]);

  // Simulation steps for immersive secure transmission logs
  const triggerTransmission = () => {
    setStatus("TRANSMITTING");
    setTransmitLogs(["Uplinking direct communication link..."]);
    
    setTimeout(() => {
      setTransmitLogs(prev => [...prev, "Checking satellite coordinates... OK."]);
    }, 500);

    setTimeout(() => {
      setTransmitLogs(prev => [...prev, "Handshaking encrypted tunnel via AES-256..."]);
    }, 1100);

    setTimeout(() => {
      setTransmitLogs(prev => [...prev, `Streaming secure payload parameter from user [${formData.name.toLowerCase()}]...`]);
    }, 1700);

    setTimeout(() => {
      setTransmitLogs(prev => [...prev, "Registering memory log in local storage matrices..."]);
    }, 2300);

    setTimeout(() => {
      setTransmitLogs(prev => [...prev, "Payload transmission successful. Link closed gracefully."]);
      setStatus("SUCCESS");
      
      // Save locally to localStorage so that they run real integrations!
      const existing = localStorage.getItem("aayush_messages") || "[]";
      const parsed = JSON.parse(existing);
      parsed.push({ ...formData, timestamp: new Date().toISOString() });
      localStorage.setItem("aayush_messages", JSON.stringify(parsed));
    }, 3000);
  };

  return (
    <div className="space-y-12 py-6 md:py-12 max-w-4xl mx-auto px-4 md:px-0 animate-in fade-in slide-in-from-bottom-8 duration-500">
      
      <div className="flex flex-col md:flex-row justify-between gap-6 border-b border-[#1a1a2e ] pb-6">
        <div>
          <span className="font-mono text-[10px] text-rose-500 tracking-widest uppercase block font-bold mb-1">SECURE UPLINK CORE</span>
          <h1 className="font-display-system text-4xl font-black text-white uppercase tracking-tight">TRANSMIT DIRECT SECTOR PACKS</h1>
          <p className="text-xs text-gray-400 font-sans">Sync directly with Aayush sir's digital operating modules. Response rate is fully active.</p>
        </div>

        {/* Tactical coordinates coordinates specs */}
        <div className="flex flex-col gap-1 text-xs font-mono text-gray-400 md:text-right">
          <div><span className="text-gray-500 text-[10px]">SYS_MAIL:</span> <a href={`mailto:${BIOGRAPHY.email}`} className="text-cyan-400 hover:underline">{BIOGRAPHY.email}</a></div>
          <div><span className="text-gray-500 text-[10px]">SYS_CELL:</span> <span className="text-[#00F2FF] font-bold">{BIOGRAPHY.phone}</span></div>
          <div><span className="text-gray-500 text-[10px]">SYS_COOR:</span> <span className="uppercase text-purple-400">INDORE MP MP_SOL_7</span></div>
        </div>
      </div>

      <div className="grid md:grid-cols-5 gap-8">
        
        {/* Multiverse Styled Console Form */}
        <div className="md:col-span-3 rounded-3xl border border-cyan-500/15 bg-[#040409]/95 p-6 space-y-6 shadow-2xl relative">
          
          <div className="absolute top-0 right-3 p-3">
            <span className="text-[8px] font-mono text-[#00F2FF]/60 uppercase tracking-widest block">TELEMETRY_PORT_3000</span>
          </div>

          <div className="flex items-center justify-between border-b border-white/[0.03] pb-3">
            <span className="font-mono text-[10px] text-cyan-400 uppercase tracking-widest font-extrabold">TRANSMIT PIPELINE TERMINAL v3.2</span>
            <div className="flex gap-1.5">
              <span className="h-2 w-2 rounded-full bg-rose-500/50" />
              <span className="h-2 w-2 rounded-full bg-yellow-500/50" />
              <span className="h-2 w-2 rounded-full bg-emerald-500/50 animate-pulse" />
            </div>
          </div>

          {status === "SUCCESS" ? (
            <div className="py-12 text-center space-y-4 animate-in zoom-in-95 duration-200">
              <div className="h-14 w-14 rounded-full bg-cyan-950/50 border-2 border-[#00F2FF] text-[#00F2FF] flex items-center justify-center mx-auto shadow-[0_0_20px_rgba(0,242,255,0.4)]">
                <CheckCircle2 className="h-6 w-6 animate-pulse" />
              </div>
              <h3 className="font-display-system text-base font-black text-white uppercase tracking-wider">Payload Synced Completed</h3>
              <p className="font-mono text-xs text-gray-400">Message successfully registered into secure local matrices. Encryption complete.</p>
              <button
                onClick={() => {
                  setFormData({ name: "", email: "", message: "" });
                  setStatus("IDLE");
                }}
                className="mt-4 font-mono text-[10px] uppercase font-bold text-cyan-300 underline hover:text-white transition-colors block mx-auto"
              >
                Sync structural package files
              </button>
            </div>
          ) : status === "TRANSMITTING" ? (
            <div className="font-mono text-xs space-y-3.5 py-6 font-light">
              {transmitLogs.map((log, index) => (
                <div key={index} className="flex gap-2.5 items-center text-gray-400">
                  <span className="text-[#00F2FF] font-black">▶</span>
                  <p>{log}</p>
                </div>
              ))}
              <div className="flex items-center gap-2.5 text-cyan-400 animate-pulse font-extrabold pt-4">
                <RefreshCw className="h-4 w-4 animate-spin text-purple-400" />
                <span>ACTIVE STREAM_HANDSHAKE PROCEDURES IN COURSE...</span>
              </div>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                triggerTransmission();
              }}
              className="space-y-4"
            >
              <div className="space-y-1.5">
                <label className="font-mono text-[9px] text-gray-500 uppercase tracking-widest font-extrabold block">ENTITY DESCRIP_LABEL</label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Acme corp principal director"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full rounded border border-cyan-500/10 bg-[#06060c] px-4 py-3 font-mono text-xs text-white placeholder-gray-700 focus:border-[#00F2FF]/50 focus:outline-none focus:bg-cyan-950/5 transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-mono text-[9px] text-gray-500 uppercase tracking-widest font-extrabold block">DIGITAL LINK EMAIL_CHANNELS</label>
                <input
                  required
                  type="email"
                  placeholder="e.g. director@acme.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full rounded border border-cyan-500/10 bg-[#06060c] px-4 py-3 font-mono text-xs text-white placeholder-gray-700 focus:border-[#00F2FF]/50 focus:outline-none focus:bg-cyan-950/5 transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-mono text-[9px] text-gray-500 uppercase tracking-widest font-extrabold block">COGNITIVE PARAMETER NARRATIVES</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Describe your career internship details, product specifications, or visual guidelines options..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full rounded border border-cyan-500/10 bg-[#06060c] px-4 py-3 font-mono text-xs text-white placeholder-gray-700 focus:border-[#00F2FF]/50 focus:outline-none focus:bg-cyan-950/5 transition-all resize-none font-sans font-light"
                />
              </div>

              <button
                type="submit"
                className="group w-full flex items-center justify-center gap-3 rounded bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-mono text-xs font-black uppercase tracking-widest py-4 hover:scale-[1.01] transition-transform shadow-[0_0_20px_rgba(6,182,212,0.3)] cursor-pointer"
              >
                <span>TRANSMIT PARAMETERS LINK</span>
                <Send className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </button>
            </form>
          )}
        </div>

        {/* Contact info cards - social widgets */}
        <div className="md:col-span-2 space-y-4">
          <div className="rounded-3xl border border-cyan-500/10 bg-white/[0.01] p-5 space-y-4">
            <span className="font-mono text-[9px] text-gray-500 uppercase tracking-widest block font-bold border-b border-white/[0.03] pb-2">HQ UPLINK COORDINATES</span>
            
            <a
              href={BIOGRAPHY.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between rounded-2xl border border-cyan-500/10 bg-[#040409]/95 p-4 text-xs font-mono text-gray-300 hover:text-[#00F2FF] hover:border-cyan-500/30 transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded bg-indigo-500/15 border border-indigo-500/30 text-indigo-400 shadow-[0_0_10px_rgba(99,102,241,0.2)]">
                  <Link2 className="h-4 w-4" />
                </div>
                <span>LINKEDIN // MATRIX</span>
              </div>
              <ExternalLink className="h-3.5 w-3.5 text-gray-600 group-hover:text-[#00F2FF] transition-colors" />
            </a>

            <a
              href={BIOGRAPHY.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between rounded-2xl border border-cyan-500/10 bg-[#040409]/95 p-4 text-xs font-mono text-gray-300 hover:text-[#00F2FF] hover:border-cyan-500/30 transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded bg-purple-500/15 border border-purple-500/30 text-purple-400 shadow-[0_0_10px_rgba(139,92,246,0.2)]">
                  <Code className="h-4 w-4" />
                </div>
                <span>GITHUB // VECTOR CORES</span>
              </div>
              <ExternalLink className="h-3.5 w-3.5 text-gray-600 group-hover:text-[#00F2FF] transition-colors" />
            </a>
          </div>

          <div className="rounded-3xl border border-purple-500/10 bg-[#05050b]/80 p-5 space-y-2.5 relative overflow-hidden">
            <h4 className="font-mono text-[9px] font-extrabold text-purple-400 uppercase tracking-widest flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-rose-500" />
              <span>GUARDIAN INTELLIGENCE PROMPT</span>
            </h4>
            <p className="font-sans text-[11px] leading-relaxed text-gray-400 font-light">
              "Sir, direct communications paths are encrypted. However, my neural system is active to deliver and synthesize resumes instantly inside the / gateway dialogue matrix."
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}
