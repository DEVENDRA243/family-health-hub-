"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  Users,
  Pill,
  UserPlus,
  Check,
  Clock,
  Wifi,
  Battery,
  ShieldCheck,
  Heart,
  Plus,
} from "lucide-react";

export function SmartphoneDemoFrame() {
  // 4 Sequential Real Workflow Steps:
  // 0: Add Family Member (Name, Relationship, Vitals)
  // 1: Assign Prescription & Scheduled Times to that Member
  // 2: Live Daily Schedule & Swipe to Take Dose
  // 3: Synchronized Care Circle Overview (100% Adherence)
  const [currentStep, setCurrentStep] = useState(0);

  // Auto-advance through the 4 workflow steps
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % 4);
    }, 4200);
    return () => clearInterval(interval);
  }, []);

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

        {/* Inner OLED Display: LIGHT MODE WORKFLOW */}
        <div className="relative w-full h-full bg-[#f8fafc] text-slate-900 rounded-[2.3rem] overflow-hidden flex flex-col justify-between border border-slate-200 select-none font-sans shadow-inner">
          {/* Top Status Bar & Dynamic Island (Light Mode) */}
          <div className="relative z-40 pt-2 px-6 flex items-center justify-between text-[11px] font-bold text-slate-800 bg-white/95 backdrop-blur-md border-b border-slate-100">
            <span>9:41</span>
            {/* Dynamic Island */}
            <div className="w-24 h-5 bg-black rounded-full flex items-center justify-between px-2 border border-white/20 shadow-inner">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[9px] text-emerald-400 font-mono tracking-tight font-bold">CARE HUB</span>
              <span className="w-2 h-2 rounded-full bg-[#222] border border-white/20" />
            </div>
            <div className="flex items-center gap-1.5 text-slate-700">
              <Wifi className="w-3 h-3" />
              <Battery className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Website Top Header in Light Mode */}
          <div className="px-3.5 py-2 bg-white border-b border-slate-200/80 flex items-center justify-between shadow-xs">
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
                  Active Care Circle
                </p>
              </div>
            </div>

            {/* Workflow Progress Breadcrumb */}
            <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[8.5px] font-mono font-bold">
              Step {currentStep + 1} of 4
            </span>
          </div>

          {/* Workflow Stage Container */}
          <div className="relative flex-1 overflow-y-auto overflow-x-hidden p-3 bg-slate-50/80 no-scrollbar space-y-2 flex flex-col justify-center">
            <AnimatePresence mode="wait">
              {/* STEP 1: ADDING A FAMILY MEMBER */}
              {currentStep === 0 && (
                <motion.div
                  key="step-add-member"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-2"
                >
                  <div className="flex items-center justify-between px-0.5">
                    <span className="text-[10px] font-black uppercase text-slate-800 tracking-tight flex items-center gap-1">
                      <UserPlus className="w-3 h-3 text-emerald-600" /> 1. Add Family Member
                    </span>
                    <span className="text-[8px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded">
                      Profile Form
                    </span>
                  </div>

                  <div className="p-3 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
                    <div>
                      <span className="text-[8.5px] font-bold text-slate-500 uppercase">Full Name</span>
                      <div className="mt-0.5 px-2 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-[10px] font-bold text-slate-800 flex items-center justify-between">
                        <span>Eleanor Vance</span>
                        <Check className="w-3 h-3 text-emerald-600" />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <span className="text-[8.5px] font-bold text-slate-500 uppercase">Role</span>
                        <div className="mt-0.5 px-2 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-[9.5px] font-semibold text-slate-800">
                          Grandmother
                        </div>
                      </div>
                      <div>
                        <span className="text-[8.5px] font-bold text-slate-500 uppercase">Blood Group</span>
                        <div className="mt-0.5 px-2 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-[9.5px] font-semibold text-slate-800">
                          O-Positive (O+)
                        </div>
                      </div>
                    </div>

                    <div>
                      <span className="text-[8.5px] font-bold text-slate-500 uppercase">Condition Notes</span>
                      <div className="mt-0.5 px-2 py-1 rounded-lg bg-slate-50 border border-slate-200 text-[9px] font-medium text-slate-700">
                        Type 2 Diabetes • Hypertension
                      </div>
                    </div>

                    <motion.div
                      initial={{ scale: 0.95 }}
                      animate={{ scale: [0.95, 1.02, 1] }}
                      transition={{ delay: 0.8, duration: 0.3 }}
                      className="w-full py-1.5 rounded-lg bg-emerald-600 text-white font-bold text-[10px] flex items-center justify-center gap-1 shadow-xs"
                    >
                      <Check className="w-3 h-3 stroke-[3]" /> Added to Circle
                    </motion.div>
                  </div>
                </motion.div>
              )}

              {/* STEP 2: ASSIGNING MEDICATIONS & SCHEDULES */}
              {currentStep === 1 && (
                <motion.div
                  key="step-assign-med"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-2"
                >
                  <div className="flex items-center justify-between px-0.5">
                    <span className="text-[10px] font-black uppercase text-slate-800 tracking-tight flex items-center gap-1">
                      <Pill className="w-3 h-3 text-emerald-600" /> 2. Assign Prescriptions
                    </span>
                    <span className="text-[8px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded">
                      Assigning
                    </span>
                  </div>

                  <div className="p-3 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
                    <div className="flex items-center gap-2 p-1.5 rounded-lg bg-emerald-50 border border-emerald-200">
                      <div className="w-6 h-6 rounded-md bg-emerald-600 text-white text-[9px] font-bold flex items-center justify-center">
                        EV
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-slate-900 leading-tight">Assigned To:</p>
                        <p className="text-[8.5px] text-emerald-800 font-semibold">Eleanor Vance (Grandmother)</p>
                      </div>
                    </div>

                    <div>
                      <span className="text-[8.5px] font-bold text-slate-500 uppercase">Medication</span>
                      <div className="mt-0.5 px-2 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-[10px] font-bold text-slate-900">
                        Metformin HCl 500mg
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <span className="text-[8.5px] font-bold text-slate-500 uppercase">Dosage</span>
                        <div className="mt-0.5 px-2 py-1 rounded-lg bg-slate-50 border border-slate-200 text-[9px] font-semibold text-slate-800">
                          1 Tablet
                        </div>
                      </div>
                      <div>
                        <span className="text-[8.5px] font-bold text-slate-500 uppercase">Schedule</span>
                        <div className="mt-0.5 px-2 py-1 rounded-lg bg-slate-50 border border-slate-200 text-[9px] font-semibold text-slate-800">
                          08:00 AM Daily
                        </div>
                      </div>
                    </div>

                    <motion.div
                      initial={{ scale: 0.95 }}
                      animate={{ scale: [0.95, 1.02, 1] }}
                      transition={{ delay: 0.8, duration: 0.3 }}
                      className="w-full py-1.5 rounded-lg bg-emerald-600 text-white font-bold text-[10px] flex items-center justify-center gap-1 shadow-xs"
                    >
                      <Check className="w-3 h-3 stroke-[3]" /> Prescription Scheduled
                    </motion.div>
                  </div>
                </motion.div>
              )}

              {/* STEP 3: LIVE DASHBOARD SCHEDULE & SWIPING DOSE */}
              {currentStep === 2 && (
                <motion.div
                  key="step-swipe-dose"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-2"
                >
                  <div className="flex items-center justify-between px-0.5">
                    <span className="text-[10px] font-black uppercase text-slate-800 tracking-tight flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-emerald-600" /> 3. Live Dose Schedule
                    </span>
                    <span className="text-[8px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded">
                      Swipe Gesture
                    </span>
                  </div>

                  {/* Scheduled Dose Card with Live Swipe Animation */}
                  <div className="relative">
                    {/* Simulated Touch Hand pointer */}
                    <motion.div
                      className="absolute z-30 pointer-events-none"
                      initial={{ left: 16, top: 22, opacity: 0 }}
                      animate={{
                        left: [16, 16, 175],
                        opacity: [0, 1, 1],
                      }}
                      transition={{ duration: 1.4, delay: 0.3, ease: "easeInOut" }}
                    >
                      <div className="w-7 h-7 rounded-full bg-slate-900/60 border-2 border-emerald-500 shadow-md flex items-center justify-center backdrop-blur-xs">
                        <span className="w-2 h-2 rounded-full bg-emerald-400" />
                      </div>
                    </motion.div>

                    <motion.div
                      animate={{ x: [0, 0, 75, 250], opacity: [1, 1, 1, 0] }}
                      transition={{ duration: 1.6, delay: 0.4 }}
                      className="p-3 rounded-2xl bg-white border border-slate-200 shadow-sm relative z-20"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[11px] font-black text-slate-900 uppercase tracking-tight">
                          Metformin 500mg
                        </span>
                        <span className="text-[8px] font-bold bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded font-mono">
                          DUE NOW
                        </span>
                      </div>
                      <p className="text-[9px] text-slate-500">Eleanor Vance (Grandmother) • 08:00 AM</p>
                      <div className="mt-2 flex items-center justify-between text-[9px] text-emerald-600 font-bold border-t border-slate-100 pt-1.5">
                        <span className="flex items-center gap-1">
                          <Check className="w-3 h-3" /> Swipe Right to Confirm Taken
                        </span>
                        <span className="font-mono text-slate-400">8:00 AM</span>
                      </div>
                    </motion.div>

                    {/* Dose Confirmed Celebration Card */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 2.1 }}
                      className="p-3 rounded-2xl bg-emerald-50 border border-emerald-300 text-center space-y-1 shadow-sm mt-1"
                    >
                      <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-xs">
                        <Check className="w-4 h-4 stroke-[3]" />
                      </div>
                      <p className="text-[11px] font-black text-emerald-800 uppercase tracking-tight">
                        Dose Logged Successfully!
                      </p>
                      <p className="text-[8.5px] text-emerald-700">Adherence updated across family circle</p>
                    </motion.div>
                  </div>
                </motion.div>
              )}

              {/* STEP 4: SYNCHRONIZED CARE CIRCLE OVERVIEW */}
              {currentStep === 3 && (
                <motion.div
                  key="step-circle-sync"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-2"
                >
                  <div className="flex items-center justify-between px-0.5">
                    <span className="text-[10px] font-black uppercase text-slate-800 tracking-tight flex items-center gap-1">
                      <Users className="w-3 h-3 text-emerald-600" /> 4. Care Circle Synchronized
                    </span>
                    <span className="text-[8px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded">
                      100% Adherence
                    </span>
                  </div>

                  <div className="p-2.5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-1.5">
                    {[
                      { name: "Eleanor Vance", role: "Grandparent", status: "Metformin Taken", badge: "Done", color: "text-emerald-700 bg-emerald-50 border-emerald-200" },
                      { name: "Robert Vance", role: "Father", status: "Daily Multi Taken", badge: "Done", color: "text-emerald-700 bg-emerald-50 border-emerald-200" },
                      { name: "Sarah Vance", role: "Mother", status: "Omega-3 Taken", badge: "Done", color: "text-emerald-700 bg-emerald-50 border-emerald-200" },
                      { name: "Emma Vance", role: "Child", status: "Vitamin C Due 2PM", badge: "Upcoming", color: "text-amber-800 bg-amber-50 border-amber-200" },
                    ].map((m, idx) => (
                      <div
                        key={idx}
                        className="p-1.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between text-[9px]"
                      >
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-emerald-500" />
                          <div>
                            <p className="font-bold text-slate-900 leading-tight">{m.name}</p>
                            <p className="text-[8px] text-slate-500">{m.status}</p>
                          </div>
                        </div>
                        <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded border ${m.color}`}>
                          {m.badge}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Bottom Dock Navigation in Light Mode */}
          <div className="relative z-40 bg-white border-t border-slate-200 px-4 pt-2 pb-1 flex items-center justify-between text-slate-400">
            <div className={`flex flex-col items-center gap-0.5 ${currentStep === 2 ? "text-emerald-600 font-bold" : ""}`}>
              <Calendar className="w-3.5 h-3.5" />
              <span className="text-[8px] font-semibold">Schedule</span>
            </div>
            <div className={`flex flex-col items-center gap-0.5 ${currentStep === 0 || currentStep === 3 ? "text-emerald-600 font-bold" : ""}`}>
              <Users className="w-3.5 h-3.5" />
              <span className="text-[8px] font-semibold">Circle</span>
            </div>
            <div className={`flex flex-col items-center gap-0.5 ${currentStep === 1 ? "text-emerald-600 font-bold" : ""}`}>
              <Pill className="w-3.5 h-3.5" />
              <span className="text-[8px] font-semibold">Medicines</span>
            </div>
            <div className="flex flex-col items-center gap-0.5 opacity-60">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span className="text-[8px] font-semibold">Safety</span>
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
