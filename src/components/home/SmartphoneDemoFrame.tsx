"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  Users,
  Pill,
  BarChart3,
  ShieldAlert,
  Check,
  Clock,
  Sparkles,
  Wifi,
  Battery,
  ScanLine,
  Activity,
  AlertTriangle,
  RotateCw,
} from "lucide-react";
import { sounds } from "@/lib/audio";

export function SmartphoneDemoFrame() {
  const [activeTab, setActiveTab] = useState<"schedule" | "radar" | "scanner">("schedule");
  const [doseTaken, setDoseTaken] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);

  // Auto-cycle through the 3 mobile screens every 6 seconds if user hasn't paused
  useEffect(() => {
    if (!autoRotate) return;
    const tabs: Array<"schedule" | "radar" | "scanner"> = ["schedule", "radar", "scanner"];
    const interval = setInterval(() => {
      setActiveTab((prev) => {
        const nextIdx = (tabs.indexOf(prev) + 1) % tabs.length;
        return tabs[nextIdx];
      });
    }, 6000);
    return () => clearInterval(interval);
  }, [autoRotate]);

  const handleTakeDose = () => {
    sounds.playSuccess();
    setDoseTaken(true);
    setTimeout(() => {
      setDoseTaken(false);
    }, 4000);
  };

  return (
    <div className="relative flex flex-col items-center">
      {/* Interactive Screen Selector Pills */}
      <div className="flex items-center gap-1.5 p-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-4 shadow-xl z-20">
        <button
          onClick={() => {
            setActiveTab("schedule");
            setAutoRotate(false);
          }}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold transition-all ${
            activeTab === "schedule"
              ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 shadow-sm"
              : "text-white/60 hover:text-white"
          }`}
        >
          <Calendar className="w-3 h-3" />
          <span>Live Schedule</span>
        </button>

        <button
          onClick={() => {
            setActiveTab("radar");
            setAutoRotate(false);
          }}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold transition-all ${
            activeTab === "radar"
              ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 shadow-sm"
              : "text-white/60 hover:text-white"
          }`}
        >
          <Activity className="w-3 h-3" />
          <span>Biometric HUD</span>
        </button>

        <button
          onClick={() => {
            setActiveTab("scanner");
            setAutoRotate(false);
          }}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold transition-all ${
            activeTab === "scanner"
              ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 shadow-sm"
              : "text-white/60 hover:text-white"
          }`}
        >
          <ScanLine className="w-3 h-3" />
          <span>AI Pill OCR</span>
        </button>

        {!autoRotate && (
          <button
            onClick={() => setAutoRotate(true)}
            title="Resume Auto-Tour"
            className="p-1.5 rounded-full text-white/40 hover:text-white hover:bg-white/10 transition-colors"
          >
            <RotateCw className="w-3 h-3" />
          </button>
        )}
      </div>

      {/* Floating Ambient Backlight Glow */}
      <div className="absolute -inset-4 bg-gradient-to-tr from-emerald-500/20 via-teal-500/10 to-transparent rounded-[3.5rem] blur-2xl pointer-events-none -z-10" />

      {/* Smartphone Chassis Container */}
      <div className="relative w-[300px] sm:w-[330px] md:w-[350px] aspect-[9/18.5] bg-[#121316] rounded-[3rem] p-2.5 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9),0_0_40px_rgba(16,185,129,0.15)] border-[6px] border-[#26282e]">
        {/* Subtle Side Buttons (Hardware buttons simulation) */}
        <div className="absolute -left-[9px] top-24 w-[3px] h-8 bg-[#33363f] rounded-l-sm" />
        <div className="absolute -left-[9px] top-36 w-[3px] h-12 bg-[#33363f] rounded-l-sm" />
        <div className="absolute -left-[9px] top-52 w-[3px] h-12 bg-[#33363f] rounded-l-sm" />
        <div className="absolute -right-[9px] top-32 w-[3px] h-16 bg-[#33363f] rounded-r-sm" />

        {/* Glossy Reflection Gradient Overlay */}
        <div className="absolute inset-2.5 rounded-[2.3rem] overflow-hidden pointer-events-none z-30">
          <div className="absolute -top-32 -left-32 w-80 h-96 bg-gradient-to-br from-white/10 via-transparent to-transparent rotate-12 transform" />
        </div>

        {/* Inner OLED Display */}
        <div className="relative w-full h-full bg-[#0a0b0e] rounded-[2.3rem] overflow-hidden flex flex-col justify-between border border-white/5 select-none font-sans text-white">
          {/* Top Speaker & Dynamic Island Notch */}
          <div className="relative z-40 pt-2 px-6 flex items-center justify-between text-[11px] font-semibold text-white/70">
            <span>9:41</span>
            {/* Dynamic Island */}
            <div className="w-24 h-5 bg-black rounded-full flex items-center justify-between px-2 border border-white/10 shadow-inner">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[9px] text-emerald-400 font-mono tracking-tight font-bold">HUB ACTIVE</span>
              <span className="w-2 h-2 rounded-full bg-[#1c1d22] border border-white/20" />
            </div>
            <div className="flex items-center gap-1.5">
              <Wifi className="w-3 h-3 text-white/80" />
              <Battery className="w-3.5 h-3.5 text-white/80" />
            </div>
          </div>

          {/* App Header Inside Phone */}
          <div className="px-4 pt-2.5 pb-2 border-b border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-black font-black text-xs shadow-md shadow-emerald-500/20">
                DK
              </div>
              <div>
                <p className="text-[11px] font-bold tracking-tight leading-none text-white">
                  Kumar Circle
                </p>
                <p className="text-[9px] text-emerald-400 font-medium tracking-wide flex items-center gap-1 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping inline-block" />
                  Synced • 4 Members
                </p>
              </div>
            </div>

            <div className="px-2 py-0.5 rounded-full bg-rose-500/20 border border-rose-500/30 flex items-center gap-1">
              <ShieldAlert className="w-2.5 h-2.5 text-rose-400 animate-pulse" />
              <span className="text-[9px] font-bold text-rose-300 font-mono">SOS READY</span>
            </div>
          </div>

          {/* Screen Content Views with Framer Motion Animation */}
          <div className="relative flex-1 overflow-y-auto overflow-x-hidden p-3 space-y-2.5 no-scrollbar">
            <AnimatePresence mode="wait">
              {activeTab === "schedule" && (
                <motion.div
                  key="schedule-screen"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-2.5"
                >
                  {/* Today's Mini HUD Bar */}
                  <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] text-white/50 uppercase tracking-widest font-bold">
                        Today's Doses
                      </p>
                      <p className="text-xs font-black text-white mt-0.5">
                        {doseTaken ? "2 of 3 Completed" : "1 of 3 Completed"}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 text-[11px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-lg border border-emerald-500/20">
                      <Sparkles className="w-3 h-3" />
                      <span>{doseTaken ? "67%" : "33%"}</span>
                    </div>
                  </div>

                  {/* Dose Card 1: Completed */}
                  <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-[10px]">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </div>
                      <div>
                        <p className="text-[11px] font-bold text-white leading-tight">
                          Metformin 500mg
                        </p>
                        <p className="text-[9px] text-white/60">Dev Kumar • 08:00 AM</p>
                      </div>
                    </div>
                    <span className="text-[9px] font-mono font-bold text-emerald-400 bg-emerald-500/20 px-1.5 py-0.5 rounded">
                      TAKEN
                    </span>
                  </div>

                  {/* Dose Card 2: Interactive Swipe/Take Action */}
                  <div
                    className={`p-2.5 rounded-xl border transition-all ${
                      doseTaken
                        ? "bg-emerald-500/10 border-emerald-500/30"
                        : "bg-white/[0.04] border-white/10 hover:border-emerald-500/40"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <div>
                        <div className="flex items-center gap-1.5">
                          <p className="text-[11px] font-bold text-white leading-tight">
                            Amoxicillin 250mg
                          </p>
                          <span className="text-[8px] font-bold bg-amber-500/20 text-amber-300 px-1 rounded">
                            DUE NOW
                          </span>
                        </div>
                        <p className="text-[9px] text-white/60">Aarav (Kid) • 02:00 PM</p>
                      </div>
                      <span className="text-[9px] text-white/40 flex items-center gap-1 font-mono">
                        <Clock className="w-2.5 h-2.5" /> 2:00 PM
                      </span>
                    </div>

                    <div className="pt-1 flex items-center justify-between gap-2 border-t border-white/5">
                      <span className="text-[9px] text-white/50 italic">
                        {doseTaken ? "Logged successfully!" : "Tap to mark taken:"}
                      </span>
                      {doseTaken ? (
                        <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-400 animate-bounce">
                          <Check className="w-3 h-3 stroke-[3]" /> Logged!
                        </div>
                      ) : (
                        <button
                          onClick={handleTakeDose}
                          className="px-2.5 py-1 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black text-[10px] font-bold flex items-center gap-1 shadow-sm transition-transform active:scale-95 cursor-pointer"
                        >
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                          <span>Take Dose</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Dose Card 3: Upcoming */}
                  <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between opacity-75">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-white/5 text-white/50 flex items-center justify-center font-bold text-[10px]">
                        <Clock className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <p className="text-[11px] font-bold text-white/90 leading-tight">
                          Omega-3 Fish Oil
                        </p>
                        <p className="text-[9px] text-white/50">Priya (Spouse) • 08:00 PM</p>
                      </div>
                    </div>
                    <span className="text-[8px] font-mono text-white/40 bg-white/5 px-1.5 py-0.5 rounded">
                      UPCOMING
                    </span>
                  </div>

                  {/* Emergency Refill Pill Alert */}
                  <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-between text-[9px]">
                    <span className="text-amber-300 font-bold flex items-center gap-1">
                      <AlertTriangle className="w-2.5 h-2.5" /> 1 Medicine Low Stock
                    </span>
                    <span className="text-white/60">3 pills left</span>
                  </div>
                </motion.div>
              )}

              {activeTab === "radar" && (
                <motion.div
                  key="radar-screen"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-3"
                >
                  {/* Biometric Concentric Ring Graphic */}
                  <div className="p-3 rounded-2xl bg-white/[0.04] border border-white/10 flex flex-col items-center justify-center text-center">
                    <div className="relative w-28 h-28 flex items-center justify-center">
                      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                        {/* Outer track */}
                        <circle cx="50" cy="50" r="40" stroke="rgba(16,185,129,0.15)" strokeWidth="7" fill="none" />
                        <circle
                          cx="50"
                          cy="50"
                          r="40"
                          stroke="#10b981"
                          strokeWidth="7"
                          strokeDasharray="251.2"
                          strokeDashoffset="60"
                          strokeLinecap="round"
                          fill="none"
                        />

                        {/* Mid track */}
                        <circle cx="50" cy="50" r="28" stroke="rgba(245,158,11,0.15)" strokeWidth="6" fill="none" />
                        <circle
                          cx="50"
                          cy="50"
                          r="28"
                          stroke="#f59e0b"
                          strokeWidth="6"
                          strokeDasharray="175.9"
                          strokeDashoffset="40"
                          strokeLinecap="round"
                          fill="none"
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-base font-black text-white">88%</span>
                        <span className="text-[8px] text-white/50 uppercase font-mono">Adherence</span>
                      </div>
                    </div>

                    {/* Vitals Pulse ECG */}
                    <div className="w-full mt-2 pt-2 border-t border-white/5 flex items-center justify-between text-[9px]">
                      <span className="text-white/60 uppercase tracking-widest font-mono">Vitals ECG</span>
                      <svg className="w-20 h-4 stroke-emerald-400 fill-none" viewBox="0 0 100 20">
                        <path
                          d="M0 10 L25 10 L30 3 L35 17 L40 10 L55 10 L60 2 L65 18 L70 10 L100 10"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                      <span className="text-emerald-400 font-bold">Optimal</span>
                    </div>
                  </div>

                  {/* Family Members Orbit List */}
                  <div className="space-y-1.5">
                    <p className="text-[9px] font-bold text-white/50 uppercase tracking-wider px-1">
                      Care Circle Sync
                    </p>
                    {[
                      { name: "Dev Kumar", role: "Head", status: "100% Done", color: "text-emerald-400" },
                      { name: "Priya Kumar", role: "Spouse", status: "1 Pending", color: "text-amber-400" },
                      { name: "Aarav", role: "Child", status: "Due Now", color: "text-emerald-400" },
                    ].map((m, idx) => (
                      <div
                        key={idx}
                        className="px-2.5 py-1.5 rounded-lg bg-white/[0.03] border border-white/5 flex items-center justify-between text-[10px]"
                      >
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-emerald-500" />
                          <span className="font-bold text-white">{m.name}</span>
                          <span className="text-[9px] text-white/40 font-mono">({m.role})</span>
                        </div>
                        <span className={`font-mono text-[9px] font-bold ${m.color}`}>{m.status}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {activeTab === "scanner" && (
                <motion.div
                  key="scanner-screen"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-2.5"
                >
                  {/* Cyberpunk Optical Reticle Box */}
                  <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-gradient-to-b from-teal-950/30 to-black border border-teal-500/40 p-3 flex flex-col justify-between">
                    {/* Corner Reticles */}
                    <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-teal-400" />
                    <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-teal-400" />
                    <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-teal-400" />
                    <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-teal-400" />

                    {/* Animated Scanning Laser Line */}
                    <motion.div
                      className="absolute left-2 right-2 h-0.5 bg-gradient-to-r from-transparent via-teal-400 to-transparent shadow-[0_0_8px_#2dd4bf]"
                      animate={{ top: ["15%", "85%", "15%"] }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
                    />

                    <div className="flex items-center justify-between text-[8px] font-mono text-teal-300">
                      <span>[ AI SCANNING RETICLE ]</span>
                      <span className="animate-pulse">REC 60FPS</span>
                    </div>

                    <div className="text-center py-4">
                      <p className="text-xs font-mono font-bold text-white">METFORMIN HCl 500mg</p>
                      <p className="text-[9px] text-teal-300/80 font-mono mt-0.5">Rx Identified &bull; 99.4% Match</p>
                    </div>

                    <div className="bg-black/60 backdrop-blur-xs rounded p-1.5 border border-teal-500/20 text-[8px] font-mono text-white/80">
                      Suggested: Twice daily with meals
                    </div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5 text-[9px] space-y-1">
                    <p className="font-bold text-white flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-emerald-400" /> Instant Prescription Ingestion
                    </p>
                    <p className="text-white/60">
                      Converts clinic labels directly into automated calendar reminders with allergen alerts.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Bottom Mobile Navigation Dock */}
          <div className="relative z-40 bg-[#0d0e12] border-t border-white/10 px-3 pt-2 pb-1.5 flex items-center justify-between text-white/50">
            <button
              onClick={() => setActiveTab("schedule")}
              className={`flex flex-col items-center gap-0.5 ${
                activeTab === "schedule" ? "text-emerald-400" : "hover:text-white"
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              <span className="text-[8px] font-semibold">Schedule</span>
            </button>
            <button
              onClick={() => setActiveTab("radar")}
              className={`flex flex-col items-center gap-0.5 ${
                activeTab === "radar" ? "text-emerald-400" : "hover:text-white"
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span className="text-[8px] font-semibold">Circle</span>
            </button>
            <button
              onClick={() => setActiveTab("scanner")}
              className={`flex flex-col items-center gap-0.5 ${
                activeTab === "scanner" ? "text-emerald-400" : "hover:text-white"
              }`}
            >
              <ScanLine className="w-3.5 h-3.5" />
              <span className="text-[8px] font-semibold">Scanner</span>
            </button>
            <div className="flex flex-col items-center gap-0.5 opacity-60">
              <Pill className="w-3.5 h-3.5" />
              <span className="text-[8px] font-semibold">Cabinet</span>
            </div>
            <div className="flex flex-col items-center gap-0.5 opacity-60">
              <BarChart3 className="w-3.5 h-3.5" />
              <span className="text-[8px] font-semibold">Reports</span>
            </div>
          </div>

          {/* iOS / Modern Home Indicator Bar */}
          <div className="pb-1.5 bg-[#0d0e12]">
            <div className="w-24 h-1 bg-white/30 rounded-full mx-auto" />
          </div>
        </div>
      </div>
    </div>
  );
}
