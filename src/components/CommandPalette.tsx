import React, { useEffect, useState, useRef } from "react";
import { Terminal, Search, User, Folder, Briefcase, Mail, Cpu, ArrowRight } from "lucide-react";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (route: string) => void;
}

export default function CommandPalette({ isOpen, onClose, onNavigate }: CommandPaletteProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const commands = [
    { name: "System Initialize: Main Hub", route: "/", description: "Access standard home layout, overview metrics", icon: Terminal, category: "Core Core" },
    { name: "Retrieve Archive: About Dossier", route: "/about", description: "View biographical documents and certifications", icon: User, category: "Information" },
    { name: "Launch Showcase: Projects Catalog", route: "/projects", description: "Expedite custom project portfolio directories", icon: Folder, category: "Showcase" },
    { name: "Report Display: UniEvent Specifications", route: "/projects/unievent", description: "Inspect full stack college event system specs", icon: Cpu, category: "Project Detail" },
    { name: "Report Display: AtlasDesk Architecture", route: "/projects/atlasdesk", description: "Review reusable UI components and systems layout", icon: Cpu, category: "Project Detail" },
    { name: "Query Archives: Experience Journals", route: "/experience", description: "Examine engineering workflows & internships", icon: Briefcase, category: "Information" },
    { name: "Uplink Secure: Contact Terminal", route: "/contact", description: "Establish dynamic, recorded direct communication channels", icon: Mail, category: "Communication" },
  ];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        if (isOpen) onClose();
        else onClose(); // toggle mechanism handled down in parent component but lets support it
      }
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const filteredCommands = commands.filter(cmd =>
    cmd.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cmd.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cmd.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelect = (route: string) => {
    onNavigate(route);
    onClose();
    setSearchTerm("");
  };

  return (
    <div id="cmd-palette-modal" className="fixed inset-0 z-50 flex items-start justify-center bg-black/80 px-4 pt-[10vh] backdrop-blur-md">
      {/* Backdrop area click to close */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Main Container */}
      <div className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-[#07070f] shadow-[0_0_50px_rgba(99,102,241,0.15)] animate-in fade-in zoom-in-95 duration-200">
        {/* Top Header Search Input */}
        <div className="relative flex items-center border-b border-white/5 bg-[#0a0a14] px-4 py-3.5">
          <Search className="mr-3 h-4 w-4 text-cyan-400" />
          <input
            ref={inputRef}
            type="text"
            className="w-full bg-transparent font-mono text-xs text-white placeholder-gray-500 focus:outline-none"
            placeholder="Type a route parameter to expedite system navigation..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <span className="rounded bg-white/5 border border-white/10 px-2 py-0.5 font-mono text-[9px] text-gray-500">ESC to quit</span>
        </div>

        {/* Categories / Commands List */}
        <div className="max-h-[350px] overflow-y-auto px-2 py-3">
          {filteredCommands.length > 0 ? (
            <div className="space-y-1">
              {filteredCommands.map((cmd) => {
                const Icon = cmd.icon;
                return (
                  <button
                    key={cmd.route}
                    onClick={() => handleSelect(cmd.route)}
                    className="group flex w-full items-center justify-between rounded-xl px-4 py-3 text-left transition-all hover:bg-white/[0.03] border border-transparent hover:border-white/5"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/[0.02] text-gray-400 group-hover:text-cyan-400 group-hover:bg-cyan-950/20 transition-all border border-white/5">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-semibold text-gray-200 group-hover:text-white transition-all">
                            {cmd.name}
                          </span>
                          <span className="rounded-full bg-cyan-950/50 border border-cyan-500/20 px-1.5 py-0.5 font-mono text-[8px] text-cyan-400">
                            {cmd.category}
                          </span>
                        </div>
                        <p className="mt-0.5 font-mono text-[10px] text-gray-500 group-hover:text-gray-400">
                          {cmd.description}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="h-3 w-3 text-gray-600 opacity-0 group-hover:opacity-100 group-hover:text-cyan-400 transition-all transform translate-x-[-4px] group-hover:translate-x-0" />
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="py-8 text-center">
              <p className="font-mono text-xs text-gray-500">No matching portfolio sectors mapped in memory bank.</p>
              <button 
                onClick={() => setSearchTerm("")} 
                className="mt-2 text-[10px] font-mono text-purple-400 hover:underline"
              >
                Reset search feed
              </button>
            </div>
          )}
        </div>

        {/* Footer info log */}
        <div className="border-t border-white/5 bg-[#04040a] px-5 py-2.5 font-mono text-[9px] text-gray-600 flex justify-between items-center">
          <span>NOVA INTERACTION BLUEPRINT V3.0</span>
          <span>ENTER TO EXECUTE ROUTE</span>
        </div>
      </div>
    </div>
  );
}
