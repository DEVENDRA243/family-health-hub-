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
  Heart,
  Activity,
  Plus,
} from "lucide-react";

export function SmartphoneDemoFrame() {
  // 4 Sequential Stages of the App Workflow:
  // 0: Add Family Member (Drawer slides up -> Member added to circle)
  // 1: Assign Prescription & Schedule (Prescription configured & scheduled)
  // 2: Live Today's Schedule & Swipe Dose (Swipe right gesture logs dose)
  // 3: Synchronized Biometric Vitals HUD (100% Adherence, live ECG pulse)
  const [stage, setStage] = useState(0);

  // Stage micro-animations
  const [formSaved, setFormSaved] = useState(false);
  const [medSaved, setMedSaved] = useState(false);
  const [doseSwiped, setDoseSwiped] = useState(false);
  const [showIslandNotification, setShowIslandNotification] = useState(false);

  // Live Current Time Sync (Local Time)
  const [statusBarTime, setStatusBarTime] = useState("");
  const [currentDoseTime, setCurrentDoseTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Format 12-hour without AM/PM for standard status bar (e.g. "12:02")
      const timeStr = now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit", hour12: true });
      const [timeOnly] = timeStr.split(" ");
      setStatusBarTime(timeOnly || "9:41");

      // Full format with AM/PM for dose cards and alerts (e.g. "12:02 PM")
      setCurrentDoseTime(timeStr);
    };

    updateTime();
    const clockTimer = setInterval(updateTime, 1000);
    return () => clearInterval(clockTimer);
  }, []);

  // Stage timeline: advances smoothly every 4.8 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setStage((s) => (s + 1) % 4);
    }, 4800);
    return () => clearInterval(timer);
  }, []);

  // Handle stage-specific micro-interactions
  useEffect(() => {
    if (stage === 0) {
      setFormSaved(false);
      const t = setTimeout(() => setFormSaved(true), 1700);
      return () => clearTimeout(t);
    } else if (stage === 1) {
      setMedSaved(false);
      const t = setTimeout(() => setMedSaved(true), 1700);
      return () => clearTimeout(t);
    } else if (stage === 2) {
      setDoseSwiped(false);
      setShowIslandNotification(false);
      const t1 = setTimeout(() => setDoseSwiped(true), 1500);
      const t2 = setTimeout(() => setShowIslandNotification(true), 2100);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    } else if (stage === 3) {
      setShowIslandNotification(false);
    }
  }, [stage]);

  return (
    <div className="relative flex flex-col items-center">
      {/* Ambient Neon Backlight Aura */}
      <div className="absolute -inset-6 bg-gradient-to-tr from-emerald-500/25 via-teal-500/15 to-transparent rounded-[4rem] blur-3xl pointer-events-none -z-10" />

      {/* Realistic Curved Smartphone Chassis */}
      <div className="relative w-[310px] sm:w-[338px] aspect-[9/18.8] bg-[#151619] rounded-[3.2rem] p-3 shadow-[0_35px_80px_-15px_rgba(0,0,0,0.95),0_0_55px_rgba(16,185,129,0.22)] border-[7px] border-[#292b33]">
        {/* Hardware Side Buttons */}
        <div className="absolute -left-[10px] top-24 w-[3px] h-8 bg-[#383a42] rounded-l-sm" />
        <div className="absolute -left-[10px] top-36 w-[3px] h-12 bg-[#383a42] rounded-l-sm" />
        <div className="absolute -left-[10px] top-52 w-[3px] h-12 bg-[#383a42] rounded-l-sm" />
        <div className="absolute -right-[10px] top-32 w-[3px] h-16 bg-[#383a42] rounded-r-sm" />

        {/* Screen Glass Reflection Glare Overlay */}
        <div className="absolute inset-3 rounded-[2.4rem] overflow-hidden pointer-events-none z-40">
          <div className="absolute -top-36 -left-36 w-88 h-104 bg-gradient-to-br from-white/20 via-transparent to-transparent rotate-12 transform" />
        </div>

        {/* Inner OLED Display: LIGHT MODE REAL APP EXPERIENCE */}
        <div className="relative w-full h-full bg-[#f8fafc] text-slate-900 rounded-[2.4rem] overflow-hidden flex flex-col justify-between border border-slate-200 select-none font-sans shadow-inner">
          {/* Top Status Bar & Dynamic Island (Displays Live Local Time) */}
          <div className="relative z-50 pt-2 px-6 flex items-center justify-between text-[11px] font-bold text-slate-800 bg-white/95 backdrop-blur-md border-b border-slate-100">
            <span>{statusBarTime || "9:41"}</span>

            {/* Dynamic Island with Real-Time Notification */}
            <motion.div
              animate={
                showIslandNotification
                  ? { width: 195, height: 26, backgroundColor: "#000" }
                  : { width: 95, height: 20, backgroundColor: "#000" }
              }
              transition={{ type: "spring", stiffness: 450, damping: 30 }}
              className="rounded-full flex items-center justify-between px-2.5 shadow-md overflow-hidden"
            >
              {showIslandNotification ? (
                <div className="w-full flex items-center justify-between text-[8px] text-white font-mono">
                  <span className="flex items-center gap-1 text-emerald-400 font-bold truncate">
                    <Check className="w-2.5 h-2.5 stroke-[3]" /> DOSE LOGGED
                  </span>
                  <span className="text-white/60">{currentDoseTime}</span>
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

          {/* Real App Header in Light Mode (No Step Badges) */}
          <div className="px-3.5 py-2.5 bg-white border-b border-slate-200 flex items-center justify-between shadow-2xs">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-emerald-600 text-white flex items-center justify-center shadow-xs">
                <Heart className="w-4 h-4 fill-white" />
              </div>
              <div>
                <p className="text-[11px] font-black tracking-tight text-slate-900 leading-none">
                  Family Health Hub
                </p>
                <p className="text-[8.5px] font-semibold text-emerald-600 flex items-center gap-1 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping inline-block" />
                  Live Sync • Family Circle
                </p>
              </div>
            </div>

            <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[8.5px] font-bold">
              Active Circle
            </span>
          </div>

          {/* Workflow Stage Container */}
          <div className="relative flex-1 overflow-y-auto overflow-x-hidden p-3 bg-slate-50/90 no-scrollbar space-y-2 flex flex-col justify-center">
            <AnimatePresence mode="wait">
              {/* STAGE 0: ADDING A FAMILY MEMBER */}
              {stage === 0 && (
                <motion.div
                  key="stage-add-member"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-2.5"
                >
                  <div className="flex items-center justify-between px-0.5">
                    <span className="text-[10.5px] font-black text-slate-800 uppercase tracking-tight flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-emerald-600" /> Add Member Profile
                    </span>
                    <span className="text-[8.5px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                      New Profile
                    </span>
                  </div>

                  {/* Clean Medical Profile Form Drawer */}
                  <div className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2.5">
                    <div className="flex items-center gap-2.5 pb-2 border-b border-slate-100">
                      <div className="w-9 h-9 rounded-full bg-purple-100 text-purple-700 font-bold text-xs flex items-center justify-center border border-purple-200 shadow-2xs">
                        👵
                      </div>
                      <div>
                        <p className="text-[11px] font-bold text-slate-900 leading-tight">
                          Grandmother Eleanor
                        </p>
                        <p className="text-[8.5px] text-slate-500">Family Care Circle</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-[9px]">
                      <div className="p-1.5 rounded-lg bg-slate-50 border border-slate-200">
                        <span className="text-[8px] font-bold text-slate-400 uppercase block">Role</span>
                        <span className="font-bold text-slate-800">Grandparent</span>
                      </div>
                      <div className="p-1.5 rounded-lg bg-slate-50 border border-slate-200">
                        <span className="text-[8px] font-bold text-slate-400 uppercase block">Blood Type</span>
                        <span className="font-bold text-slate-800">O-Positive (O+)</span>
                      </div>
                    </div>

                    <div className="p-2 rounded-lg bg-slate-50 border border-slate-200 text-[9px]">
                      <span className="text-[8px] font-bold text-slate-400 uppercase block">Allergies & Care</span>
                      <span className="font-semibold text-slate-700">Penicillin Allergy • Daily Blood Sugar</span>
                    </div>

                    {/* Animated Tap Button */}
                    <div className="relative pt-1">
                      {!formSaved && (
                        <motion.div
                          className="absolute right-6 top-3 z-30 pointer-events-none"
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: [0.8, 1.2, 1], opacity: [0, 1, 1] }}
                          transition={{ duration: 1.2, delay: 0.3 }}
                        >
                          <div className="w-6 h-6 rounded-full bg-slate-900/60 border-2 border-emerald-400 shadow-md flex items-center justify-center">
                            <span className="w-2 h-2 rounded-full bg-emerald-400" />
                          </div>
                        </motion.div>
                      )}

                      <motion.div
                        animate={formSaved ? { backgroundColor: "#059669" } : { backgroundColor: "#10b981" }}
                        className="w-full py-2 rounded-xl text-white font-bold text-[10px] flex items-center justify-center gap-1.5 shadow-xs"
                      >
                        {formSaved ? (
                          <>
                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                            <span>Member Added to Circle!</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" />
                            <span>Confirm & Add to Circle</span>
                          </>
                        )}
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* STAGE 1: ASSIGNING PRESCRIPTION & SCHEDULE */}
              {stage === 1 && (
                <motion.div
                  key="stage-assign-med"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-2.5"
                >
                  <div className="flex items-center justify-between px-0.5">
                    <span className="text-[10.5px] font-black text-slate-800 uppercase tracking-tight flex items-center gap-1">
                      <Pill className="w-3.5 h-3.5 text-emerald-600" /> Assign Prescription
                    </span>
                    <span className="text-[8.5px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                      Prescription
                    </span>
                  </div>

                  {/* Prescription Configuration Card */}
                  <div className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2.5">
                    <div className="flex items-center gap-2 p-2 rounded-xl bg-purple-50 border border-purple-200">
                      <span className="text-base">👵</span>
                      <div>
                        <p className="text-[10px] font-bold text-slate-900 leading-tight">
                          Assigning to Grandmother Eleanor
                        </p>
                        <p className="text-[8.5px] text-purple-700 font-semibold">Senior Care Circle</p>
                      </div>
                    </div>

                    <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-black text-slate-900">Metformin HCl 500mg</span>
                        <span className="text-[8px] font-bold bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded">
                          30 Tablets
                        </span>
                      </div>
                      <p className="text-[8.5px] text-slate-500 mt-0.5">1 tablet with meal</p>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-[9px]">
                      <div className="p-2 rounded-lg bg-emerald-50 border border-emerald-200 text-center">
                        <Clock className="w-3 h-3 text-emerald-600 mx-auto mb-0.5" />
                        <span className="text-[8px] text-slate-500 block">Morning Slot</span>
                        <span className="font-bold text-emerald-800">08:00 AM</span>
                      </div>
                      <div className="p-2 rounded-lg bg-slate-50 border border-slate-200 text-center">
                        <Clock className="w-3 h-3 text-slate-400 mx-auto mb-0.5" />
                        <span className="text-[8px] text-slate-500 block">Evening Slot</span>
                        <span className="font-bold text-slate-700">08:00 PM</span>
                      </div>
                    </div>

                    <motion.div
                      animate={medSaved ? { backgroundColor: "#059669" } : { backgroundColor: "#10b981" }}
                      className="w-full py-2 rounded-xl text-white font-bold text-[10px] flex items-center justify-center gap-1.5 shadow-xs"
                    >
                      {medSaved ? (
                        <>
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                          <span>Prescription Scheduled!</span>
                        </>
                      ) : (
                        <>
                          <Clock className="w-3.5 h-3.5" />
                          <span>Save & Sync Calendar</span>
                        </>
                      )}
                    </motion.div>
                  </div>
                </motion.div>
              )}

              {/* STAGE 2: LIVE TODAY'S SCHEDULE & SWIPE GESTURE */}
              {stage === 2 && (
                <motion.div
                  key="stage-swipe-dose"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-2.5"
                >
                  <div className="flex items-center justify-between px-0.5">
                    <span className="text-[10.5px] font-black text-slate-800 uppercase tracking-tight flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-emerald-600" /> Today's Live Schedule
                    </span>
                    <span className="text-[8.5px] font-mono font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                      {doseSwiped ? "100% Completed" : "Due Now"}
                    </span>
                  </div>

                  {/* Dose Card with Tinder-Style Swipe Physics */}
                  <div className="relative">
                    {!doseSwiped && (
                      <motion.div
                        className="absolute z-30 pointer-events-none"
                        initial={{ left: 20, top: 22, opacity: 0 }}
                        animate={{
                          left: [20, 20, 185],
                          opacity: [0, 1, 1],
                        }}
                        transition={{ duration: 1.4, delay: 0.2, ease: "easeInOut" }}
                      >
                        <div className="w-7 h-7 rounded-full bg-slate-900/60 border-2 border-emerald-500 shadow-md flex items-center justify-center backdrop-blur-xs">
                          <span className="w-2 h-2 rounded-full bg-emerald-400" />
                        </div>
                      </motion.div>
                    )}

                    <motion.div
                      animate={
                        doseSwiped
                          ? { x: 260, opacity: 0, scale: 0.9 }
                          : { x: [0, 0, 75], transition: { duration: 1.2, delay: 0.3 } }
                      }
                      transition={{ duration: 0.35 }}
                      className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-sm relative z-20"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[11px] font-black text-slate-900 uppercase tracking-tight">
                          Metformin 500mg
                        </span>
                        <span className="text-[8px] font-bold bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded font-mono">
                          {currentDoseTime || "Due Now"}
                        </span>
                      </div>
                      <p className="text-[9px] text-slate-500 font-medium">Grandmother Eleanor • 1 Tablet with meal</p>
                      <div className="mt-2.5 flex items-center justify-between text-[9px] text-emerald-600 font-bold border-t border-slate-100 pt-1.5">
                        <span className="flex items-center gap-1">
                          <Check className="w-3 h-3 stroke-[2.5]" /> Swipe Right to Mark Taken
                        </span>
                        <span className="font-mono text-slate-400">{currentDoseTime}</span>
                      </div>
                    </motion.div>

                    {/* Celebration Card after Swipe */}
                    {doseSwiped && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-300 text-center space-y-1 shadow-sm"
                      >
                        <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-xs">
                          <Check className="w-4 h-4 stroke-[3]" />
                        </div>
                        <p className="text-[11px] font-black text-emerald-800 uppercase tracking-tight">
                          Dose Confirmed!
                        </p>
                        <p className="text-[8.5px] text-emerald-700">Notification dispatched to all care members</p>
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              )}

              {/* STAGE 3: SYNCHRONIZED BIOMETRIC VITALS & CIRCLE STATUS */}
              {stage === 3 && (
                <motion.div
                  key="stage-vitals-hud"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-2.5"
                >
                  <div className="p-3 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col items-center text-center">
                    <div className="flex items-center justify-between w-full mb-1">
                      <span className="text-[10px] font-black uppercase text-slate-800 flex items-center gap-1">
                        <Activity className="w-3.5 h-3.5 text-emerald-600" /> Biometric Vitals HUD
                      </span>
                      <span className="text-[8.5px] font-mono text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded font-bold">
                        100% OPTIMAL
                      </span>
                    </div>

                    {/* Activity Rings Graphic */}
                    <div className="relative w-26 h-26 flex items-center justify-center my-0.5">
                      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="38" stroke="#e2e8f0" strokeWidth="7" fill="none" />
                        <motion.circle
                          cx="50"
                          cy="50"
                          r="38"
                          stroke="#10b981"
                          strokeWidth="7"
                          strokeDasharray="238.7"
                          initial={{ strokeDashoffset: 238.7 }}
                          animate={{ strokeDashoffset: 0 }}
                          transition={{ duration: 1.2, ease: "easeOut" }}
                          strokeLinecap="round"
                          fill="none"
                        />
                        <circle cx="50" cy="50" r="26" stroke="#f1f5f9" strokeWidth="6" fill="none" />
                        <motion.circle
                          cx="50"
                          cy="50"
                          r="26"
                          stroke="#f59e0b"
                          strokeWidth="6"
                          strokeDasharray="163.3"
                          initial={{ strokeDashoffset: 163.3 }}
                          animate={{ strokeDashoffset: 15 }}
                          transition={{ duration: 1.4, ease: "easeOut", delay: 0.1 }}
                          strokeLinecap="round"
                          fill="none"
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-base font-black text-slate-900">100%</span>
                        <span className="text-[7.5px] text-slate-400 font-mono uppercase font-bold">Adherence</span>
                      </div>
                    </div>

                    {/* ECG Pulse Line */}
                    <div className="w-full mt-1 pt-1.5 border-t border-slate-100 flex items-center justify-between text-[8.5px]">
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

                  {/* Family Members Synchronized Status */}
                  <div className="space-y-1.5">
                    <p className="text-[9px] font-black text-slate-600 uppercase tracking-wider px-0.5">
                      Family Circle Status
                    </p>
                    {[
                      { name: "Grandmother Eleanor", role: "Senior", status: "Metformin Taken", badge: "text-emerald-700 bg-emerald-50" },
                      { name: "Father", role: "Head", status: "Daily Multi Taken", badge: "text-emerald-700 bg-emerald-50" },
                      { name: "Mother", role: "Caregiver", status: "Omega-3 Taken", badge: "text-emerald-700 bg-emerald-50" },
                    ].map((m, idx) => (
                      <div
                        key={idx}
                        className="px-2.5 py-1.5 rounded-xl bg-white border border-slate-200/80 flex items-center justify-between text-[9px] shadow-2xs"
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
            </AnimatePresence>
          </div>

          {/* Bottom App Navigation Dock in Light Mode */}
          <div className="relative z-40 bg-white border-t border-slate-200 px-4 pt-2 pb-1.5 flex items-center justify-between text-slate-400">
            <button
              onClick={() => setStage(2)}
              className={`flex flex-col items-center gap-0.5 cursor-pointer ${
                stage === 2 ? "text-emerald-600 font-bold" : "hover:text-slate-800"
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              <span className="text-[8px] font-semibold">Schedule</span>
            </button>
            <button
              onClick={() => setStage(0)}
              className={`flex flex-col items-center gap-0.5 cursor-pointer ${
                stage === 0 ? "text-emerald-600 font-bold" : "hover:text-slate-800"
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span className="text-[8px] font-semibold">Circle</span>
            </button>
            <button
              onClick={() => setStage(1)}
              className={`flex flex-col items-center gap-0.5 cursor-pointer ${
                stage === 1 ? "text-emerald-600 font-bold" : "hover:text-slate-800"
              }`}
            >
              <Pill className="w-3.5 h-3.5" />
              <span className="text-[8px] font-semibold">Medicines</span>
            </button>
            <button
              onClick={() => setStage(3)}
              className={`flex flex-col items-center gap-0.5 cursor-pointer ${
                stage === 3 ? "text-emerald-600 font-bold" : "hover:text-slate-800"
              }`}
            >
              <Activity className="w-3.5 h-3.5" />
              <span className="text-[8px] font-semibold">Vitals</span>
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
