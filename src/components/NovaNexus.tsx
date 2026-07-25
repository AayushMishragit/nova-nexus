import React, { useState, useEffect, useRef } from "react";
import { Cpu, Send, Sparkles, X, Terminal, ArrowRight, Zap, Radio, RefreshCw, Activity, Shield, Layers, HelpCircle, AlertCircle } from "lucide-react";
import { ChatMessage } from "../types";

interface NovaNexusProps {
  onNavigate: (route: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

const SUGGESTED_PROMPTS = [
  { label: "Summarize B.Tech credentials", text: "What is Aayush sir's B.Tech major, aggregate score, and college?" },
  { label: "Check UniEvent Architecture", text: "Explain how UniEvent secures role-based administrative directories." },
  { label: "Explore experience history", text: "Show Aayush sir's Frontend Intern experience and tasks." },
  { label: "Initiate contact uplink", text: "How can I contact Aayush sir for business/internships? Navigate me there." },
  { label: "Explore AtlasDesk project", text: "What are the core features of the AtlasDesk UI System?" }
];

export default function NovaNexus({ onNavigate, isOpen, onClose }: NovaNexusProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isBooting, setIsBooting] = useState(true);
  const [connectionStatus, setConnectionStatus] = useState("ESTABLISHING LINK TO HQ CORES");
  const [syncedSectors, setSyncedSectors] = useState<string[]>(["Core Engine Mode"]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize opening greetings
  useEffect(() => {
    if (messages.length === 0 && isOpen) {
      setIsBooting(true);
      const timer1 = setTimeout(() => {
        setConnectionStatus("MULTIVERSE COMMERCE SECURE // GEMINI CORE ACTIVE");
        setSyncedSectors(["Core Engine", "Dossier Matrix", "Mission Archive", "SMTP Secure Relay"]);
        setIsBooting(false);
        setMessages([
          {
            id: "system-init",
            role: "assistant",
            content: "Nova Nexus Intelligence Online.\n\nSecure communication established with the headquarters command center.\n\nAll parameters, work experience archives, and weapon schematics for Aayush sir are ready for traversal.\n\nHow can I serve you today?",
            timestamp: new Date()
          }
        ]);
      }, 1500);

      return () => clearTimeout(timer1);
    }
  }, [messages, isOpen]);

  // Scroll to bottom on updates
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSendMessage = async (customText?: string) => {
    const textToSend = customText || inputMessage;
    if (!textToSend.trim()) return;

    if (!customText) {
      setInputMessage("");
    }

    const newUserMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: textToSend,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newUserMsg]);
    setIsTyping(true);

    try {
      // Create request payload history
      const reqHistory = messages
        .filter(m => m.id !== "system-init")
        .map(m => ({
          role: m.role,
          content: m.content
        }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          history: reqHistory
        })
      });

      if (!res.ok) {
        throw new Error("Uplink package synchronization error.");
      }

      const data = await res.json();
      let replyText = data.text || "No reply cataloged in matrix.";

      // Scan for custom [NAVIGATE: /route] triggers from LLM output
      const navRegex = /\[NAVIGATE:\s*([^\]]+)\]/;
      const match = replyText.match(navRegex);
      if (match) {
        const targetRoute = match[1].trim();
        // Redirect client
        setTimeout(() => {
          onNavigate(targetRoute);
        }, 1500);
        // Strip the block or augment it visually
        replyText = replyText.replace(navRegex, `\n\n*(System Action: Initiating space-time jumping to ${targetRoute} portal...)*`);
      }

      const newAssistantMsg: ChatMessage = {
        id: `assist-${Date.now()}`,
        role: "assistant",
        content: replyText,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, newAssistantMsg]);
    } catch (err) {
      console.error(err);
      setMessages(prev => [
        ...prev,
        {
          id: `assist-error-${Date.now()}`,
          role: "assistant",
          content: "Headquarters gateway is currently secure from outer-space queries. Backup memory core active.\n\nAll credentials indicate Aayush sir has outstanding achievements. Use the manual terminal tabs to navigate his Dossier or contact him directly under the Uplink portal.",
          timestamp: new Date()
        }
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/75 p-2 sm:p-4 backdrop-blur-md animate-in fade-in duration-300">
      {/* Background closer click overlay */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Futuristic OS Assistant Sliding Panel */}
      <div className="relative flex h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-3xl border border-cyan-500/25 bg-[#030308]/95 shadow-[0_0_80px_rgba(6,182,212,0.3)] backdrop-blur-3xl animate-in slide-in-from-right duration-350">
        
        {/* Dynamic Glowing Cyber Header */}
        <div className="relative flex items-center justify-between border-b border-cyan-500/10 bg-[#06060f] p-4">
          <div className="flex items-center gap-3">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-950/40 border border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.3)]">
              <Cpu className="h-5 w-5 text-cyan-400 animate-spin [animation-duration:15s]" />
              <div className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,1)]" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-display-system text-xs font-black tracking-widest text-[#f3f4f6]">NOVA_NEXUS AI</span>
                <span className="relative flex h-1.5 w-1.5"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span><span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400"></span></span>
              </div>
              <p className="font-mono text-[8px] text-cyan-300/80 uppercase tracking-tight">
                {connectionStatus}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setMessages([])}
              className="group flex h-8 w-8 items-center justify-center rounded-xl border border-white/5 bg-white/[0.02] text-gray-400 hover:text-white transition-all"
              title="Re-initialize neural engine"
            >
              <RefreshCw className="h-3.5 w-3.5 group-hover:rotate-180 transition-transform duration-500 text-purple-400" />
            </button>
            <button
              id="nexus-close-btn"
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-xl border border-cyan-500/20 bg-cyan-950/10 text-gray-400 hover:text-white hover:bg-rose-950/20 hover:border-rose-500/20 transition-all cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Animated Hologram Circular Scanner HUD HUD */}
        <div className="bg-[#05050f] border-b border-white/[0.03] px-4 py-2.5 flex items-center justify-between text-[10px] font-mono text-gray-500">
          <div className="flex items-center gap-2">
            {/* Spinning Holographic Compass Ring */}
            <div className="h-6 w-6 rounded-full border border-dashed border-[#00F2FF]/40 animate-[spin_10s_linear_infinite] flex items-center justify-center">
              <div className="h-3 w-3 rounded-full border border-dotted border-purple-500 animate-[spin_5s_linear_infinite_reverse]" />
            </div>
            <span>ACTIVE SECTOR HANDSHAKES:</span>
          </div>
          <div className="flex gap-1.5 overflow-hidden max-w-[200px]">
            {syncedSectors.map((sec, i) => (
              <span key={i} className="bg-cyan-950/30 border border-cyan-500/20 text-[#00F2FF] px-1.5 py-0.5 rounded-[3px] text-[7px] tracking-tight whitespace-nowrap">
                {sec}
              </span>
            ))}
          </div>
        </div>

        {/* Messaging Central Stage */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#030308] shadow-inner relative">
          
          {/* Futuristic Subtle Scanning Grid line sweeping inside dialogue */}
          <div className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-[#00F2FF]/20 to-transparent top-0 animate-[bounce_4s_infinite]" />

          {isBooting ? (
            <div className="flex flex-col items-center justify-center h-full space-y-4">
              <div className="relative">
                <div className="w-16 h-16 rounded-full border border-cyan-500/20 flex items-center justify-center animate-spin border-t-cyan-400"></div>
                <Cpu className="absolute inset-0 m-auto h-7 w-7 text-cyan-400 animate-pulse" />
              </div>
              <p className="font-mono text-[9px] text-[#00F2FF] tracking-[0.2em] animate-pulse">SYNCHRONIZING SYSLOG MATRIX CORES...</p>
            </div>
          ) : (
            <>
              {messages.map((msg, index) => {
                const isAssistant = msg.role === "assistant";
                return (
                  <div
                    key={msg.id || index}
                    className={`flex flex-col ${isAssistant ? "items-start" : "items-end"} animate-fade-in`}
                  >
                    <div className="flex items-center gap-1.5 mb-1 text-[8px] font-mono text-gray-500">
                      <span>{isAssistant ? "◆ HEADQUARTERS_CONSCIOUSNESS" : "◇ GUEST_COMMANDER"}</span>
                    </div>

                    <div
                      className={`max-w-[88%] rounded-2xl px-4 py-3 text-xs leading-relaxed font-sans ${
                        isAssistant
                          ? "bg-gradient-to-b from-[#080812] to-[#040409] border border-cyan-500/20 text-gray-100 shadow-xl relative"
                          : "bg-gradient-to-br from-purple-950/40 to-indigo-950/30 border border-purple-500/35 text-indigo-100"
                      }`}
                    >
                      {isAssistant && (
                        /* Small design dot indicators on system replies */
                        <div className="absolute top-1 right-1 flex gap-0.5">
                          <span className="h-1 w-1 rounded-full bg-cyan-400" />
                          <span className="h-1 w-1 rounded-full bg-purple-400" />
                        </div>
                      )}
                      <p className="whitespace-pre-wrap font-sans font-light leading-relaxed">{msg.content}</p>
                    </div>
                  </div>
                );
              })}

              {isTyping && (
                <div className="flex flex-col items-start space-y-1">
                  <span className="text-[8px] font-mono text-cyan-400 tracking-wider">▲ DECRYPTING SECTORS AT MILLISECOND INTERVALS...</span>
                  
                  {/* Holographic Signal Waveform Bars */}
                  <div className="rounded-2xl px-4 py-3 bg-[#06060c] border border-cyan-500/25 text-cyan-300/80 flex items-center gap-3">
                    <span className="font-mono text-[9px] tracking-widest text-[#00F2FF]">NEXUS_SPECTRUM:</span>
                    <div className="flex items-end gap-1 h-3 shrink-0">
                      <span className="bg-cyan-400 w-1 rounded animate-[pulse_0.4s_infinite]" style={{ height: '30%' }} />
                      <span className="bg-purple-400 w-1 rounded animate-[pulse_0.6s_infinite]" style={{ height: '80%' }} />
                      <span className="bg-cyan-400 w-1 rounded animate-[pulse_0.5s_infinite]" style={{ height: '50%' }} />
                      <span className="bg-[#00F2FF] w-1 rounded animate-[pulse_0.7s_infinite]" style={{ height: '90%' }} />
                      <span className="bg-rose-400 w-1 rounded animate-[pulse_0.3s_infinite]" style={{ height: '40%' }} />
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </>
          )}
        </div>

        {/* Dynamic Suggested Actions HUD */}
        {!isTyping && !isBooting && (
          <div className="px-4 py-3 border-t border-cyan-500/10 bg-[#040409]">
            <p className="font-mono text-[8px] text-gray-500 uppercase tracking-widest mb-2 font-bold">MUTIVERSE TRAVERSAL COORDINATES</p>
            <div className="flex flex-wrap gap-1.5">
              {SUGGESTED_PROMPTS.map((prompt, i) => (
                <button
                  key={i}
                  onClick={() => handleSendMessage(prompt.text)}
                  className="flex items-center gap-1 rounded-full border border-cyan-500/15 bg-cyan-950/20 hover:bg-cyan-950/40 px-2.5 py-1 text-[9px] text-cyan-300 font-mono transition-all hover:border-cyan-400/50 cursor-pointer"
                >
                  <Sparkles className="h-2.5 w-2.5 text-purple-400" />
                  <span>{prompt.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* User Input Terminal Area */}
        <div className="bg-[#020204] p-4 border-t border-cyan-500/10">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="relative flex items-center rounded-xl border border-cyan-500/20 bg-[#040409] px-3.5 py-1 focus-within:border-cyan-500/60 transition-colors"
          >
            <Terminal className="mr-2 h-4 w-4 text-cyan-500/60" />
            <input
              type="text"
              className="h-11 w-full bg-transparent font-mono text-xs text-white placeholder-gray-600 focus:outline-none"
              placeholder="Inject tactical queries into Nova Nexus Matrix (e.g. B.Tech?)..."
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              disabled={isTyping || isBooting}
            />
            <button
              type="submit"
              disabled={isTyping || isBooting || !inputMessage.trim()}
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-r from-cyan-400 to-indigo-500 text-white disabled:opacity-30 transition-all shadow-[0_0_15px_rgba(0,242,255,0.4)] cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
          <div className="mt-2.5 flex items-center justify-between font-mono text-[8px] text-gray-500 px-1">
            <span>UPLINK PROTOCOL: SECURE SSL C8</span>
            <span>PRESS ENTER TO STREAM ENCRYPTED BUNDLES</span>
          </div>
        </div>

      </div>
    </div>
  );
}
