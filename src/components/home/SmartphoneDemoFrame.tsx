"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  Users,
  Pill,
  Check,
  Clock,
  Wifi,
  Battery,
  ShieldCheck,
  Heart,
  Activity,
  ScanLine,
  Sparkles,
  AlertTriangle,
  ArrowRight,
  Send,
} from "lucide-react";

export function SmartphoneDemoFrame() {
  // Cinematic Timeline Phases (0 to 3)
  // 0: Morning Schedule & Swipe Dose (with Dynamic Island drop)
  // 1: Live Biometric Activity Rings & ECG Pulse
  // 2: 3D Digital Medicine Shelf with Liquid Gauges
  // 3: AI Prescription Scanner with Laser Sweep
  const [phase, setPhase] = useState(0);

  // Phase 0 internal animation states
  const [swiped, setSwiped] = useState(false);
  const [islandAlert, setIslandAlert] = useState(false);

  // Continuous auto-play loop (5 seconds per phase)
  useEffect(() => {
    const timer = setInterval(() => {
      setPhase((p) => (p + 1) % 4);
    }, 5200);
    return () => clearInterval(timer);
  }, []);

  // Trigger phase 0 micro-interactions
  useEffect(() => {
    if (phase === 0) {
      setSwiped(false);
      setIslandAlert(false);

      const swipeTimer = setTimeout(() => {
        setSwiped(true);
      }, 1600);

      const islandTimer = setTimeout(() => {
        setIslandAlert(true);
      }, 2200);

      return () => {
        clearTimeout(swipeTimer);
        clearTimeout(islandTimer);
      };
    } else {
      setIslandAlert(false);
    }
  }, [phase]);

  return (
    <div className="relative flex flex-col items-center">
      {/* Floating Ambient Backlight Glow */}
      <div className="absolute -inset-6 bg-gradient-to-tr from-emerald-500/25 via-teal-500/15 to-transparent rounded-[4rem] blur-3xl pointer-events-none -z-10" />

      {/* Realistic Smartphone Chassis */}
      <div className="relative w-[315px] sm:w-[340px] aspect-[9/18.8] bg-[#141518] rounded-[3.2rem] p-3 shadow-[0_35px_80px_-15px_rgba(0,0,0,0.95),0_0_55px_rgba(16,185,129,0.2)] border-[7px] border-[#292b33]">
        {/* Hardware Buttons Simulation */}
        <div className="absolute -left-[10px] top-24 w-[3px] h-8 bg-[#383a42] rounded-l-sm" />
        <div className="absolute -left-[10px] top-36 w-[3px] h-12 bg-[#383a42] rounded-l-sm" />
        <div className="absolute -left-[10px] top-52 w-[3px] h-12 bg-[#383a42] rounded-l-sm" />
        <div className="absolute -right-[10px] top-32 w-[3px] h-16 bg-[#383a42] rounded-r-sm" />

        {/* Screen Glass Reflection Glare Overlay */}
        <div className="absolute inset-3 rounded-[2.4rem] overflow-hidden pointer-events-none z-40">
          <div className="absolute -top-36 -left-36 w-88 h-104 bg-gradient-to-br from-white/20 via-transparent to-transparent rotate-12 transform" />
        </div>

        {/* Inner OLED Display: LIGHT MODE EXPERIENCE */}
        <div className="relative w-full h-full bg-[#f8fafc] text-slate-900 rounded-[2.4rem] overflow-hidden flex flex-col justify-between border border-slate-200 select-none font-sans shadow-inner">
          {/* Top Status Bar & Dynamic Island (Light Mode) */}
          <div className="relative z-50 pt-2 px-6 flex items-center justify-between text-[11px] font-bold text-slate-800 bg-white/95 backdrop-blur-md border-b border-slate-100">
            <span>9:41</span>

            {/* Expanding Dynamic Island with Real-Time Alert */}
            <motion.div
              animate={
                islandAlert
                  ? { width: 180, height: 26, backgroundColor: "#000" }
                  : { width: 95, height: 20, backgroundColor: "#000" }
              }
              transition={{ type: "spring", stiffness: 450, damping: 30 }}
              className="rounded-full flex items-center justify-between px-2.5 shadow-md overflow-hidden"
            >
              {islandAlert ? (
                <div className="w-full flex items-center justify-between text-[8px] text-white font-mono">
                  <span className="flex items-center gap-1 text-emerald-400 font-bold truncate">
                    <Check className="w-2.5 h-2.5 stroke-[3]" /> DOSE TAKEN
                  </span>
                  <span className="text-white/60">08:00 AM</span>
                </div>
              ) : (
                <>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[9px] text-emerald-400 font-mono tracking-tight font-bold">CARE HUB</span>
                  <span className="w-2 h-2 rounded-full bg-[#222] border border-white/20" />
                </>
              )}
            </motion.div>

            <div className="flex items-center gap-1.5 text-slate-700">
              <Wifi className="w-3 h-3" />
              <Battery className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Website Header in Light Mode */}
          <div className="px-3.5 py-2 bg-white border-b border-slate-200 flex items-center justify-between shadow-2xs">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-emerald-600 text-white flex items-center justify-center shadow-xs">
                <Heart className="w-4 h-4 fill-white" />
              </div>
              <div>
                <p className="text-[11px] font-extrabold tracking-tight text-slate-900 leading-none">
                  Family Health Hub
                </p>
                <p className="text-[8.5px] font-semibold text-emerald-600 flex items-center gap-1 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping inline-block" />
                  Live Sync • Vance Circle
                </p>
              </div>
            </div>

            {/* Current Feature Pill Tag */}
            <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[8.5px] font-mono font-bold">
              {phase === 0 && "Today's Live Doses"}
              {phase === 1 && "Biometric Vitals"}
              {phase === 2 && "Medicine Shelf"}
              {phase === 3 && "AI Rx Scanner"}
            </span>
          </div>

          {/* Screen Content: Animated Light Mode Workflow */}
          <div className="relative flex-1 overflow-y-auto overflow-x-hidden p-3 bg-slate-50/90 no-scrollbar space-y-2.5 flex flex-col justify-center">
            <AnimatePresence mode="wait">
              {/* PHASE 0: LIVE DOSE SCHEDULE & TINDER-STYLE SWIPE */}
              {phase === 0 && (
                <motion.div
                  key="phase-schedule"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-2.5"
                >
                  <div className="flex items-center justify-between px-0.5">
                    <span className="text-[10px] font-black uppercase text-slate-800 tracking-tight flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-emerald-600" /> Today's Live Schedule
                    </span>
                    <span className="text-[8.5px] font-mono font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                      {swiped ? "100% Complete" : "50% Complete"}
                    </span>
                  </div>

                  {/* Completed Card */}
                  <div className="p-2.5 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </div>
                      <div>
                        <p className="text-[11px] font-bold text-slate-900 leading-tight">Metformin 500mg</p>
                        <p className="text-[9px] text-slate-500">Eleanor Vance • 08:00 AM</p>
                      </div>
                    </div>
                    <span className="text-[8px] font-mono font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded">
                      TAKEN
                    </span>
                  </div>

                  {/* Swiping Card with Simulated Finger Drag */}
                  <div className="relative">
                    {!swiped && (
                      <motion.div
                        className="absolute z-30 pointer-events-none"
                        initial={{ left: 20, top: 22, opacity: 0 }}
                        animate={{
                          left: [20, 20, 185],
                          opacity: [0, 1, 1],
                        }}
                        transition={{ duration: 1.4, delay: 0.2, ease: "easeInOut" }}
                      >
                        <div className="w-7 h-7 rounded-full bg-slate-900/60 border-2 border-emerald-500 shadow-lg flex items-center justify-center backdrop-blur-xs">
                          <span className="w-2 h-2 rounded-full bg-emerald-400" />
                        </div>
                      </motion.div>
                    )}

                    <motion.div
                      animate={
                        swiped
                          ? { x: 260, opacity: 0, scale: 0.9 }
                          : { x: [0, 0, 75], transition: { duration: 1.2, delay: 0.3 } }
                      }
                      transition={{ duration: 0.35 }}
                      className="p-3 rounded-xl bg-white border border-slate-200 shadow-sm relative z-20"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[11px] font-black text-slate-900 uppercase tracking-tight">
                          Amoxicillin 250mg
                        </span>
                        <span className="text-[8px] font-bold bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded font-mono">
                          DUE NOW
                        </span>
                      </div>
                      <p className="text-[9px] text-slate-500">Emma Vance (Child) • 02:00 PM</p>
                      <div className="mt-2 flex items-center justify-between text-[9px] text-emerald-600 font-bold border-t border-slate-100 pt-1.5">
                        <span className="flex items-center gap-1">
                          <Check className="w-3 h-3 stroke-[2.5]" /> Swipe Right to Take
                        </span>
                        <span className="font-mono text-slate-400">2:00 PM</span>
                      </div>
                    </motion.div>

                    {/* Dose Confirmed Toast */}
                    {swiped && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="p-3 rounded-xl bg-emerald-50 border border-emerald-300 text-center space-y-1 shadow-sm"
                      >
                        <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-xs">
                          <Check className="w-4 h-4 stroke-[3]" />
                        </div>
                        <p className="text-[11px] font-black text-emerald-800 uppercase tracking-tight">
                          Dose Confirmed!
                        </p>
                        <p className="text-[8.5px] text-emerald-700">All care members notified instantly</p>
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              )}

              {/* PHASE 1: BIOMETRIC HEALTH HUD & ECG WAVEFORM */}
              {phase === 1 && (
                <motion.div
                  key="phase-hud"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-2.5"
                >
                  <div className="p-3 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col items-center text-center">
                    <div className="flex items-center justify-between w-full mb-1">
                      <span className="text-[10px] font-black uppercase text-slate-800 flex items-center gap-1">
                        <Activity className="w-3.5 h-3.5 text-emerald-600" /> Biometric Health HUD
                      </span>
                      <span className="text-[8.5px] font-mono text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded font-bold">
                        OPTIMAL
                      </span>
                    </div>

                    {/* Concentric Rings Visualizer */}
                    <div className="relative w-28 h-28 flex items-center justify-center my-1">
                      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="40" stroke="#e2e8f0" strokeWidth="7" fill="none" />
                        <motion.circle
                          cx="50"
                          cy="50"
                          r="40"
                          stroke="#10b981"
                          strokeWidth="7"
                          strokeDasharray="251.2"
                          initial={{ strokeDashoffset: 251.2 }}
                          animate={{ strokeDashoffset: 30 }}
                          transition={{ duration: 1.2, ease: "easeOut" }}
                          strokeLinecap="round"
                          fill="none"
                        />
                        <circle cx="50" cy="50" r="28" stroke="#f1f5f9" strokeWidth="6" fill="none" />
                        <motion.circle
                          cx="50"
                          cy="50"
                          r="28"
                          stroke="#f59e0b"
                          strokeWidth="6"
                          strokeDasharray="175.9"
                          initial={{ strokeDashoffset: 175.9 }}
                          animate={{ strokeDashoffset: 25 }}
                          transition={{ duration: 1.4, ease: "easeOut", delay: 0.1 }}
                          strokeLinecap="round"
                          fill="none"
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-base font-black text-slate-900">96%</span>
                        <span className="text-[7.5px] text-slate-400 font-mono uppercase font-bold">Adherence</span>
                      </div>
                    </div>

                    {/* Heartbeat ECG Line */}
                    <div className="w-full mt-1.5 pt-1.5 border-t border-slate-100 flex items-center justify-between text-[8.5px]">
                      <span className="text-slate-500 font-bold uppercase font-mono">Real-time Vitals</span>
                      <svg className="w-20 h-4 stroke-emerald-600 fill-none" viewBox="0 0 100 20">
                        <path
                          d="M0 10 L25 10 L30 3 L35 17 L40 10 L55 10 L60 2 L65 18 L70 10 L100 10"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                      <span className="text-emerald-700 font-black">74 BPM</span>
                    </div>
                  </div>

                  {/* Family Members Synchronized */}
                  <div className="space-y-1.5">
                    <p className="text-[9px] font-black text-slate-600 uppercase tracking-wider px-0.5">
                      Care Circle Sync
                    </p>
                    {[
                      { name: "Eleanor Vance", role: "Grandmother", status: "100% Done", badge: "text-emerald-700 bg-emerald-50" },
                      { name: "Robert Vance", role: "Father", status: "All Taken", badge: "text-emerald-700 bg-emerald-50" },
                      { name: "Sarah Vance", role: "Mother", status: "All Taken", badge: "text-emerald-700 bg-emerald-50" },
                    ].map((m, idx) => (
                      <div
                        key={idx}
                        className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200/80 flex items-center justify-between text-[9.5px] shadow-2xs"
                      >
                        <div className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-emerald-500" />
                          <span className="font-bold text-slate-900">{m.name}</span>
                          <span className="text-[8px] text-slate-400 font-mono">({m.role})</span>
                        </div>
                        <span className={`font-mono text-[8.5px] font-bold px-1.5 py-0.5 rounded ${m.badge}`}>
                          {m.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* PHASE 2: 3D MEDICINE CABINET & LIQUID LEVEL GAUGES */}
              {phase === 2 && (
                <motion.div
                  key="phase-cabinet"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-2.5"
                >
                  <div className="flex items-center justify-between px-0.5">
                    <span className="text-[10px] font-black uppercase text-slate-800 tracking-tight flex items-center gap-1">
                      <Pill className="w-3.5 h-3.5 text-emerald-600" /> Digital Medicine Shelf
                    </span>
                    <span className="text-[8.5px] font-mono font-bold text-slate-500 bg-slate-200/60 px-1.5 py-0.5 rounded">
                      Inventory Gauges
                    </span>
                  </div>

                  {/* Bottle 1: Good Stock */}
                  <div className="p-2.5 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-10 rounded-md bg-slate-100 border border-slate-300 relative overflow-hidden flex items-end">
                        <div className="w-full bg-emerald-500/80 h-[80%] rounded-b-sm" />
                        <span className="absolute inset-0 flex items-center justify-center text-[8px] font-black text-slate-800">
                          80%
                        </span>
                      </div>
                      <div>
                        <p className="text-[11px] font-bold text-slate-900 leading-tight">Metformin HCl</p>
                        <p className="text-[8.5px] text-slate-500">24 of 30 pills remaining</p>
                      </div>
                    </div>
                    <span className="text-[8.5px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                      Stock Good
                    </span>
                  </div>

                  {/* Bottle 2: Low Stock Warning */}
                  <div className="p-2.5 rounded-xl bg-amber-50/60 border border-amber-300 shadow-xs flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-10 rounded-md bg-slate-100 border border-amber-300 relative overflow-hidden flex items-end">
                        <div className="w-full bg-amber-500/80 h-[20%] rounded-b-sm" />
                        <span className="absolute inset-0 flex items-center justify-center text-[8px] font-black text-slate-800">
                          20%
                        </span>
                      </div>
                      <div>
                        <p className="text-[11px] font-bold text-slate-900 leading-tight">Amoxicillin</p>
                        <p className="text-[8.5px] text-amber-800 font-semibold">3 doses left • Refill Now</p>
                      </div>
                    </div>
                    <span className="text-[8.5px] font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded shadow-2xs">
                      Order Sent
                    </span>
                  </div>

                  {/* Bottle 3: Vitamin Omega */}
                  <div className="p-2.5 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-10 rounded-md bg-slate-100 border border-slate-300 relative overflow-hidden flex items-end">
                        <div className="w-full bg-teal-500/80 h-[90%] rounded-b-sm" />
                        <span className="absolute inset-0 flex items-center justify-center text-[8px] font-black text-slate-800">
                          90%
                        </span>
                      </div>
                      <div>
                        <p className="text-[11px] font-bold text-slate-900 leading-tight">Omega-3 Fish Oil</p>
                        <p className="text-[8.5px] text-slate-500">54 of 60 capsules remaining</p>
                      </div>
                    </div>
                    <span className="text-[8.5px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                      Stock Good
                    </span>
                  </div>
                </motion.div>
              )}

              {/* PHASE 3: AI PRESCRIPTION SCANNER */}
              {phase === 3 && (
                <motion.div
                  key="phase-scanner"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-2"
                >
                  <div className="flex items-center justify-between px-0.5">
                    <span className="text-[10px] font-black uppercase text-teal-800 tracking-tight flex items-center gap-1">
                      <ScanLine className="w-3.5 h-3.5 text-teal-600" /> Smart AI Prescription Lens
                    </span>
                    <span className="text-[8px] font-mono bg-teal-100 text-teal-800 px-1.5 py-0.5 rounded animate-pulse font-bold">
                      OCR ACTIVE
                    </span>
                  </div>

                  {/* Viewfinder Lens */}
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-900 border border-teal-500/40 p-3 flex flex-col justify-between text-white shadow-sm">
                    {/* Corner Targeting Brackets */}
                    <div className="absolute top-2 left-2 w-3.5 h-3.5 border-t-2 border-l-2 border-teal-400" />
                    <div className="absolute top-2 right-2 w-3.5 h-3.5 border-t-2 border-r-2 border-teal-400" />
                    <div className="absolute bottom-2 left-2 w-3.5 h-3.5 border-b-2 border-l-2 border-teal-400" />
                    <div className="absolute bottom-2 right-2 w-3.5 h-3.5 border-b-2 border-r-2 border-teal-400" />

                    {/* Animated Scanning Laser Line */}
                    <motion.div
                      className="absolute left-2 right-2 h-0.5 bg-gradient-to-r from-transparent via-teal-400 to-transparent shadow-[0_0_10px_#2dd4bf]"
                      animate={{ top: ["12%", "88%", "12%"] }}
                      transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
                    />

                    <div className="flex items-center justify-between text-[8px] font-mono text-teal-300">
                      <span>[ TARGET DETECTED ]</span>
                      <span className="text-emerald-400 font-bold">99.4% CONFIDENCE</span>
                    </div>

                    <div className="flex-1 flex flex-col items-center justify-center text-center">
                      <div className="w-14 h-16 rounded-lg bg-teal-500/20 border border-teal-400/40 flex flex-col items-center justify-center p-1">
                        <Pill className="w-5 h-5 text-teal-300 mb-0.5" />
                        <span className="text-[7.5px] font-mono text-teal-100 font-bold">Rx BOTTLE</span>
                      </div>
                    </div>

                    {/* Auto-detected Data Pill Tag */}
                    <div className="bg-black/75 backdrop-blur-md rounded-lg p-2 border border-teal-400/30 text-[8.5px] font-mono flex items-center justify-between">
                      <div>
                        <p className="font-bold text-teal-300">Amoxicillin 250mg</p>
                        <p className="text-[7.5px] text-white/70">1 tablet &bull; Twice Daily</p>
                      </div>
                      <span className="bg-emerald-500 text-black font-extrabold text-[8px] px-1.5 py-0.5 rounded">
                        PARSED
                      </span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Bottom Dock Navigation in Light Mode */}
          <div className="relative z-40 bg-white border-t border-slate-200 px-4 pt-2 pb-1.5 flex items-center justify-between text-slate-400">
            <button
              onClick={() => setPhase(0)}
              className={`flex flex-col items-center gap-0.5 cursor-pointer ${
                phase === 0 ? "text-emerald-600 font-bold" : "hover:text-slate-800"
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              <span className="text-[8px] font-semibold">Schedule</span>
            </button>
            <button
              onClick={() => setPhase(1)}
              className={`flex flex-col items-center gap-0.5 cursor-pointer ${
                phase === 1 ? "text-emerald-600 font-bold" : "hover:text-slate-800"
              }`}
            >
              <Activity className="w-3.5 h-3.5" />
              <span className="text-[8px] font-semibold">Vitals</span>
            </button>
            <button
              onClick={() => setPhase(2)}
              className={`flex flex-col items-center gap-0.5 cursor-pointer ${
                phase === 2 ? "text-emerald-600 font-bold" : "hover:text-slate-800"
              }`}
            >
              <Pill className="w-3.5 h-3.5" />
              <span className="text-[8px] font-semibold">Cabinet</span>
            </button>
            <button
              onClick={() => setPhase(3)}
              className={`flex flex-col items-center gap-0.5 cursor-pointer ${
                phase === 3 ? "text-emerald-600 font-bold" : "hover:text-slate-800"
              }`}
            >
              <ScanLine className="w-3.5 h-3.5" />
              <span className="text-[8px] font-semibold">Scanner</span>
            </button>
          </div>

          {/* iOS Bottom Indicator Bar */}
          <div className="pb-1 bg-white">
            <div className="w-24 h-1 bg-slate-300 rounded-full mx-auto" />
          </div>
        </div>
      </div>
    </div>
  );
}
