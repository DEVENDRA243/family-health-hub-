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
  Wifi,
  Battery,
  Activity,
  Package,
  Heart,
  ChevronRight,
  Sun,
  Sunrise,
  Moon,
} from "lucide-react";

export function SmartphoneDemoFrame() {
  // Current active view inside the light mode phone:
  // 0: Live Schedule & Dose Swipe
  // 1: Biometric Rings & Health HUD
  // 2: 3D Medicine Cabinet & Stock
  const [activeStep, setActiveStep] = useState(0);
  const [doseSwiped, setDoseSwiped] = useState(false);

  // Auto-play the website walkthrough smoothly every 5.5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 3);
    }, 5500);
    return () => clearInterval(interval);
  }, []);

  // Reset & trigger dose swipe in step 0
  useEffect(() => {
    if (activeStep === 0) {
      setDoseSwiped(false);
      const timer = setTimeout(() => {
        setDoseSwiped(true);
      }, 1800);
      return () => clearTimeout(timer);
    }
  }, [activeStep]);

  return (
    <div className="relative flex flex-col items-center">
      {/* Floating Ambient Backlight Glow */}
      <div className="absolute -inset-4 bg-gradient-to-tr from-emerald-500/20 via-teal-500/10 to-transparent rounded-[3.5rem] blur-2xl pointer-events-none -z-10" />

      {/* Realistic Smartphone Chassis */}
      <div className="relative w-[305px] sm:w-[335px] aspect-[9/18.8] bg-[#1a1b20] rounded-[3rem] p-2.5 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.9),0_0_50px_rgba(16,185,129,0.18)] border-[6px] border-[#2d3038]">
        {/* Hardware Buttons Simulation */}
        <div className="absolute -left-[9px] top-24 w-[3px] h-8 bg-[#3a3d46] rounded-l-sm" />
        <div className="absolute -left-[9px] top-36 w-[3px] h-12 bg-[#3a3d46] rounded-l-sm" />
        <div className="absolute -left-[9px] top-52 w-[3px] h-12 bg-[#3a3d46] rounded-l-sm" />
        <div className="absolute -right-[9px] top-32 w-[3px] h-16 bg-[#3a3d46] rounded-r-sm" />

        {/* Screen Glass Reflection Glare Overlay */}
        <div className="absolute inset-2.5 rounded-[2.3rem] overflow-hidden pointer-events-none z-30">
          <div className="absolute -top-32 -left-32 w-80 h-96 bg-gradient-to-br from-white/20 via-transparent to-transparent rotate-12 transform" />
        </div>

        {/* Inner OLED Display: LIGHT MODE WEBSITE EXPERIENCE */}
        <div className="relative w-full h-full bg-[#f8fafc] text-slate-900 rounded-[2.3rem] overflow-hidden flex flex-col justify-between border border-slate-200 select-none font-sans shadow-inner">
          {/* Top Status Bar & Dynamic Island (Light Mode) */}
          <div className="relative z-40 pt-2 px-6 flex items-center justify-between text-[11px] font-bold text-slate-800 bg-white/90 backdrop-blur-md border-b border-slate-100">
            <span>9:41</span>
            {/* Dynamic Island */}
            <div className="w-24 h-5 bg-black rounded-full flex items-center justify-between px-2 border border-white/20 shadow-inner">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[9px] text-emerald-400 font-mono tracking-tight font-bold">HUB LIVE</span>
              <span className="w-2 h-2 rounded-full bg-[#222] border border-white/20" />
            </div>
            <div className="flex items-center gap-1.5 text-slate-700">
              <Wifi className="w-3 h-3" />
              <Battery className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Website Navigation Header (Light Mode) */}
          <div className="px-3.5 py-2 bg-white border-b border-slate-200/80 flex items-center justify-between shadow-xs">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-emerald-600 text-white font-black text-xs flex items-center justify-center shadow-xs">
                DK
              </div>
              <div>
                <p className="text-[11px] font-extrabold tracking-tight text-slate-900 leading-none">
                  Family Health Hub
                </p>
                <p className="text-[8.5px] font-semibold text-emerald-600 flex items-center gap-1 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping inline-block" />
                  Dev Kumar's Care Circle
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <span className="px-2 py-0.5 rounded-full bg-rose-50 text-rose-600 border border-rose-200 text-[8.5px] font-bold flex items-center gap-1">
                <ShieldAlert className="w-2.5 h-2.5" /> SOS
              </span>
            </div>
          </div>

          {/* Website Mobile Content in Light Mode with Fluid Transitions */}
          <div className="relative flex-1 overflow-y-auto overflow-x-hidden p-3 bg-slate-50/80 no-scrollbar space-y-2.5">
            <AnimatePresence mode="wait">
              {/* VIEW 0: TODAY'S LIVE SCHEDULE & SWIPE GESTURE */}
              {activeStep === 0 && (
                <motion.div
                  key="light-schedule"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-2.5"
                >
                  {/* Time Scrubber (Light Mode) */}
                  <div className="flex items-center gap-1 p-1 rounded-xl bg-white border border-slate-200/80 shadow-xs text-[9px] font-bold">
                    <span className="flex-1 py-1 rounded-lg bg-emerald-600 text-white text-center shadow-xs">
                      All Day
                    </span>
                    <span className="flex-1 py-1 text-slate-500 text-center flex items-center justify-center gap-0.5">
                      <Sunrise className="w-2.5 h-2.5" /> Morn
                    </span>
                    <span className="flex-1 py-1 text-slate-500 text-center flex items-center justify-center gap-0.5">
                      <Sun className="w-2.5 h-2.5" /> Aft
                    </span>
                    <span className="flex-1 py-1 text-slate-500 text-center flex items-center justify-center gap-0.5">
                      <Moon className="w-2.5 h-2.5" /> Eve
                    </span>
                  </div>

                  {/* Section Title */}
                  <div className="flex items-center justify-between px-0.5">
                    <span className="text-[10px] font-black text-slate-800 uppercase tracking-tight flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-emerald-600" /> Today's Live Schedule
                    </span>
                    <span className="text-[8.5px] font-mono font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                      {doseSwiped ? "2 of 2 Completed" : "1 of 2 Completed"}
                    </span>
                  </div>

                  {/* Dose Card 1: Completed in Light Mode */}
                  <div className="p-2.5 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </div>
                      <div>
                        <p className="text-[11px] font-bold text-slate-900 leading-tight">
                          Metformin 500mg
                        </p>
                        <p className="text-[9px] text-slate-500">Dev Kumar • 08:00 AM</p>
                      </div>
                    </div>
                    <span className="text-[8px] font-mono font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded">
                      TAKEN
                    </span>
                  </div>

                  {/* Dose Card 2: Interactive Swipe Animation in Light Mode */}
                  <div className="relative">
                    {/* Simulated Touch Pointer Hand/Circle */}
                    {!doseSwiped && (
                      <motion.div
                        className="absolute z-30 pointer-events-none"
                        initial={{ left: 16, top: 22, opacity: 0 }}
                        animate={{
                          left: [16, 16, 175],
                          opacity: [0, 1, 1],
                        }}
                        transition={{ duration: 1.5, delay: 0.2, ease: "easeInOut" }}
                      >
                        <div className="w-7 h-7 rounded-full bg-slate-900/60 border-2 border-emerald-500 shadow-md flex items-center justify-center backdrop-blur-xs">
                          <span className="w-2 h-2 rounded-full bg-emerald-400" />
                        </div>
                      </motion.div>
                    )}

                    <motion.div
                      animate={
                        doseSwiped
                          ? { x: 250, opacity: 0, scale: 0.9 }
                          : { x: [0, 0, 75], transition: { duration: 1.3, delay: 0.3 } }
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
                      <p className="text-[9px] text-slate-500">Aarav (Kid) • 02:00 PM</p>
                      <div className="mt-2 flex items-center justify-between text-[9px] text-emerald-600 font-bold border-t border-slate-100 pt-1.5">
                        <span className="flex items-center gap-1">
                          <Check className="w-3 h-3" /> Swipe Right to Take
                        </span>
                        <span className="font-mono text-slate-400">2:00 PM</span>
                      </div>
                    </motion.div>

                    {/* Success Confirmation after Swipe */}
                    {doseSwiped && (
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
                        <p className="text-[8.5px] text-emerald-700">Notification sent to Care Circle</p>
                      </motion.div>
                    )}
                  </div>

                  {/* Refill Needed Alert Card (Light Mode) */}
                  <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-md bg-amber-200 text-amber-800 flex items-center justify-center font-bold text-xs">
                        <Package className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-amber-900 leading-tight">
                          Low Stock Alert
                        </p>
                        <p className="text-[8.5px] text-amber-700">Amoxicillin • 3 doses left</p>
                      </div>
                    </div>
                    <span className="text-[8px] font-bold bg-amber-200 text-amber-900 px-1.5 py-0.5 rounded">
                      Refill
                    </span>
                  </div>
                </motion.div>
              )}

              {/* VIEW 1: BIOMETRIC HEALTH HUD & ACTIVITY RINGS (LIGHT MODE) */}
              {activeStep === 1 && (
                <motion.div
                  key="light-hud"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-2.5"
                >
                  <div className="p-3 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col items-center text-center">
                    <div className="flex items-center justify-between w-full mb-2">
                      <span className="text-[9.5px] font-black uppercase tracking-wider text-slate-800 flex items-center gap-1">
                        <Activity className="w-3 h-3 text-emerald-600" /> Biometric Health HUD
                      </span>
                      <span className="text-[8.5px] font-mono text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded font-bold">
                        OPTIMAL
                      </span>
                    </div>

                    {/* Concentric Rings Visualizer in Light Mode */}
                    <div className="relative w-28 h-28 flex items-center justify-center my-1">
                      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                        {/* Outer Taken Ring */}
                        <circle cx="50" cy="50" r="40" stroke="#e2e8f0" strokeWidth="7" fill="none" />
                        <circle
                          cx="50"
                          cy="50"
                          r="40"
                          stroke="#10b981"
                          strokeWidth="7"
                          strokeDasharray="251.2"
                          strokeDashoffset="50"
                          strokeLinecap="round"
                          fill="none"
                        />
                        {/* Inner Ring */}
                        <circle cx="50" cy="50" r="28" stroke="#f1f5f9" strokeWidth="6" fill="none" />
                        <circle
                          cx="50"
                          cy="50"
                          r="28"
                          stroke="#f59e0b"
                          strokeWidth="6"
                          strokeDasharray="175.9"
                          strokeDashoffset="35"
                          strokeLinecap="round"
                          fill="none"
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-base font-black text-slate-900">92%</span>
                        <span className="text-[7.5px] text-slate-400 font-mono uppercase font-bold">
                          Adherence
                        </span>
                      </div>
                    </div>

                    {/* Animated ECG Pulse Line in Light Mode */}
                    <div className="w-full mt-2 pt-2 border-t border-slate-100 flex items-center justify-between text-[8.5px]">
                      <span className="text-slate-500 font-bold uppercase font-mono">Heartbeat ECG</span>
                      <svg className="w-20 h-4 stroke-emerald-600 fill-none" viewBox="0 0 100 20">
                        <path
                          d="M0 10 L25 10 L30 3 L35 17 L40 10 L55 10 L60 2 L65 18 L70 10 L100 10"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                      <span className="text-emerald-700 font-black">72 BPM</span>
                    </div>
                  </div>

                  {/* Family Care Circle Status Cards */}
                  <div className="space-y-1.5">
                    <p className="text-[9px] font-black text-slate-600 uppercase tracking-wider px-0.5">
                      Family Circle Status
                    </p>
                    {[
                      { name: "Dev Kumar", role: "Head", status: "100% Done", color: "text-emerald-700 bg-emerald-50" },
                      { name: "Priya Kumar", role: "Spouse", status: "All Taken", color: "text-emerald-700 bg-emerald-50" },
                      { name: "Aarav", role: "Kid", status: "Due 2:00 PM", color: "text-amber-800 bg-amber-50" },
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
                        <span className={`font-mono text-[8.5px] font-bold px-1.5 py-0.5 rounded ${m.color}`}>
                          {m.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* VIEW 2: 3D MEDICINE CABINET (LIGHT MODE) */}
              {activeStep === 2 && (
                <motion.div
                  key="light-cabinet"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-2.5"
                >
                  <div className="flex items-center justify-between px-0.5">
                    <span className="text-[10px] font-black text-slate-800 uppercase tracking-tight flex items-center gap-1">
                      <Pill className="w-3 h-3 text-emerald-600" /> Digital Medicine Shelf
                    </span>
                    <span className="text-[8.5px] font-mono font-bold text-slate-500 bg-slate-200/60 px-1.5 py-0.5 rounded">
                      4 Prescriptions
                    </span>
                  </div>

                  {/* Bottle Card 1 */}
                  <div className="p-2.5 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      {/* Pill Bottle Liquid Meter Graphic */}
                      <div className="w-8 h-10 rounded-md bg-slate-100 border border-slate-300 relative overflow-hidden flex items-end">
                        <div className="w-full bg-emerald-500/80 h-[75%] rounded-b-sm" />
                        <span className="absolute inset-0 flex items-center justify-center text-[8px] font-black text-slate-800">
                          75%
                        </span>
                      </div>
                      <div>
                        <p className="text-[11px] font-bold text-slate-900 leading-tight">Metformin HCl</p>
                        <p className="text-[8.5px] text-slate-500">22 / 30 tablets remaining</p>
                      </div>
                    </div>
                    <span className="text-[8.5px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                      Stock Good
                    </span>
                  </div>

                  {/* Bottle Card 2: Low Stock */}
                  <div className="p-2.5 rounded-xl bg-white border border-amber-300/80 shadow-xs flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-10 rounded-md bg-slate-100 border border-amber-300 relative overflow-hidden flex items-end">
                        <div className="w-full bg-amber-500/80 h-[20%] rounded-b-sm" />
                        <span className="absolute inset-0 flex items-center justify-center text-[8px] font-black text-slate-800">
                          20%
                        </span>
                      </div>
                      <div>
                        <p className="text-[11px] font-bold text-slate-900 leading-tight">Amoxicillin</p>
                        <p className="text-[8.5px] text-amber-700 font-semibold">3 / 15 doses remaining</p>
                      </div>
                    </div>
                    <span className="text-[8.5px] font-bold text-amber-800 bg-amber-100 px-1.5 py-0.5 rounded">
                      Refill Soon
                    </span>
                  </div>

                  {/* Bottle Card 3 */}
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
                        <p className="text-[8.5px] text-slate-500">54 / 60 capsules remaining</p>
                      </div>
                    </div>
                    <span className="text-[8.5px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                      Stock Good
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Bottom Dock Navigation in Light Mode */}
          <div className="relative z-40 bg-white border-t border-slate-200 px-3 pt-2 pb-1 flex items-center justify-between text-slate-400">
            <button
              onClick={() => setActiveStep(0)}
              className={`flex flex-col items-center gap-0.5 ${
                activeStep === 0 ? "text-emerald-600 font-bold" : "hover:text-slate-800"
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              <span className="text-[8px] font-semibold">Schedule</span>
            </button>
            <button
              onClick={() => setActiveStep(1)}
              className={`flex flex-col items-center gap-0.5 ${
                activeStep === 1 ? "text-emerald-600 font-bold" : "hover:text-slate-800"
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span className="text-[8px] font-semibold">Circle</span>
            </button>
            <button
              onClick={() => setActiveStep(2)}
              className={`flex flex-col items-center gap-0.5 ${
                activeStep === 2 ? "text-emerald-600 font-bold" : "hover:text-slate-800"
              }`}
            >
              <Pill className="w-3.5 h-3.5" />
              <span className="text-[8px] font-semibold">Cabinet</span>
            </button>
            <div className="flex flex-col items-center gap-0.5 opacity-60">
              <BarChart3 className="w-3.5 h-3.5" />
              <span className="text-[8px] font-semibold">Reports</span>
            </div>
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
