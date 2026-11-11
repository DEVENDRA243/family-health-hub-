"use client";

import React, { useState, useEffect, useRef } from "react";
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
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  AlertTriangle,
  ChevronRight,
  MapPin,
} from "lucide-react";
import { sounds } from "@/lib/audio";

interface SceneStep {
  id: number;
  title: string;
  duration: number; // in seconds
  description: string;
}

const SCENES: SceneStep[] = [
  { id: 0, title: "1. Swipe-to-Take Dose", duration: 4.5, description: "Fluid Tinder-style swipe gesture to log medication" },
  { id: 1, title: "2. Care Circle Orbit", duration: 4.5, description: "Live orbital radar showing family member health halos" },
  { id: 2, title: "3. AI Prescription OCR", duration: 4.5, description: "Camera reticle scanning medicine bottle label" },
  { id: 3, title: "4. Hold-to-Confirm SOS", duration: 4.5, description: "3-second radial safety latch with GPS dispatch" },
];

export function SmartphoneDemoFrame() {
  const [currentScene, setCurrentScene] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [sceneProgress, setSceneProgress] = useState(0); // 0 to 100
  const [soundEnabled, setSoundEnabled] = useState(false);

  // Scene 0 Animation States
  const [cardSwiped, setCardSwiped] = useState(false);
  // Scene 3 Animation States
  const [sosProgress, setSosProgress] = useState(0);
  const [sosDispatched, setSosDispatched] = useState(false);

  const sceneTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Main playback engine: advances progress every 50ms
  useEffect(() => {
    if (!isPlaying) {
      if (sceneTimerRef.current) clearInterval(sceneTimerRef.current);
      return;
    }

    const currentDurationMs = SCENES[currentScene].duration * 1000;
    const intervalMs = 50;

    sceneTimerRef.current = setInterval(() => {
      setSceneProgress((prev) => {
        const next = prev + (intervalMs / currentDurationMs) * 100;
        if (next >= 100) {
          // Transition to next scene
          setCurrentScene((s) => (s + 1) % SCENES.length);
          return 0;
        }
        return next;
      });
    }, intervalMs);

    return () => {
      if (sceneTimerRef.current) clearInterval(sceneTimerRef.current);
    };
  }, [isPlaying, currentScene]);

  // Handle scene-specific scripted actions
  useEffect(() => {
    // Reset internal states on scene change
    if (currentScene === 0) {
      setCardSwiped(false);
      const timer = setTimeout(() => {
        setCardSwiped(true);
        if (soundEnabled) sounds.playSuccess();
      }, 1800);
      return () => clearTimeout(timer);
    } else if (currentScene === 3) {
      setSosProgress(0);
      setSosDispatched(false);
      // Simulate 3-second hold
      const holdInterval = setInterval(() => {
        setSosProgress((p) => {
          if (p >= 100) {
            clearInterval(holdInterval);
            setSosDispatched(true);
            if (soundEnabled) sounds.playAlert();
            return 100;
          }
          return p + 4;
        });
      }, 70);
      return () => clearInterval(holdInterval);
    }
  }, [currentScene, soundEnabled]);

  const selectScene = (idx: number) => {
    setCurrentScene(idx);
    setSceneProgress(0);
    setIsPlaying(true);
  };

  const togglePlay = () => setIsPlaying(!isPlaying);

  return (
    <div className="relative flex flex-col items-center w-full max-w-sm mx-auto">
      {/* Top Scene Navigation Track (Video Chapters) */}
      <div className="w-full mb-3 flex items-center justify-between gap-1 bg-white/5 border border-white/10 rounded-2xl p-1.5 backdrop-blur-md shadow-lg">
        {SCENES.map((scene, idx) => (
          <button
            key={scene.id}
            onClick={() => selectScene(idx)}
            className={`flex-1 py-1 px-1.5 rounded-xl text-[10px] font-bold transition-all text-center truncate ${
              currentScene === idx
                ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 shadow-sm"
                : "text-white/50 hover:text-white"
            }`}
          >
            {scene.title.split(". ")[1]}
          </button>
        ))}
      </div>

      {/* Ambient Neon Glow behind phone */}
      <div className="absolute -inset-4 bg-gradient-to-tr from-emerald-500/20 via-teal-500/10 to-transparent rounded-[3.5rem] blur-2xl pointer-events-none -z-10" />

      {/* Realistic Smartphone Chassis */}
      <div className="relative w-[310px] sm:w-[335px] aspect-[9/18.8] bg-[#121316] rounded-[3rem] p-2.5 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.95),0_0_50px_rgba(16,185,129,0.2)] border-[6px] border-[#26282e]">
        {/* Hardware Buttons Simulation */}
        <div className="absolute -left-[9px] top-24 w-[3px] h-8 bg-[#33363f] rounded-l-sm" />
        <div className="absolute -left-[9px] top-36 w-[3px] h-12 bg-[#33363f] rounded-l-sm" />
        <div className="absolute -left-[9px] top-52 w-[3px] h-12 bg-[#33363f] rounded-l-sm" />
        <div className="absolute -right-[9px] top-32 w-[3px] h-16 bg-[#33363f] rounded-r-sm" />

        {/* Screen Glass Reflection Glare */}
        <div className="absolute inset-2.5 rounded-[2.3rem] overflow-hidden pointer-events-none z-30">
          <div className="absolute -top-32 -left-32 w-80 h-96 bg-gradient-to-br from-white/10 via-transparent to-transparent rotate-12 transform" />
        </div>

        {/* Inner Screen Display (Interactive Video Walkthrough) */}
        <div className="relative w-full h-full bg-[#0a0b0e] rounded-[2.3rem] overflow-hidden flex flex-col justify-between border border-white/5 font-sans text-white select-none">
          {/* Top Status Bar & Dynamic Island */}
          <div className="relative z-40 pt-2 px-6 flex items-center justify-between text-[11px] font-semibold text-white/80 bg-black/50 backdrop-blur-xs">
            <span>9:41</span>
            {/* Dynamic Island with Live Status Pill */}
            <div className="w-24 h-5 bg-black rounded-full flex items-center justify-between px-2 border border-white/15 shadow-inner">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[9px] text-emerald-400 font-mono tracking-tight font-bold">LIVE HUB</span>
              <span className="w-2 h-2 rounded-full bg-[#1c1d22] border border-white/20" />
            </div>
            <div className="flex items-center gap-1.5">
              <Wifi className="w-3 h-3 text-white/80" />
              <Battery className="w-3.5 h-3.5 text-white/80" />
            </div>
          </div>

          {/* App Header Inside Phone */}
          <div className="px-4 py-2 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-black font-black text-xs shadow-md shadow-emerald-500/20">
                DK
              </div>
              <div>
                <p className="text-[11px] font-bold tracking-tight text-white leading-none">
                  Family Health Hub
                </p>
                <p className="text-[9px] text-emerald-400 font-medium flex items-center gap-1 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping inline-block" />
                  Synced • Dev's Care Circle
                </p>
              </div>
            </div>

            <span className="px-2 py-0.5 rounded-full bg-white/10 text-[9px] font-mono text-white/70 border border-white/10">
              DEMO MODE
            </span>
          </div>

          {/* Animated Video Walkthrough Scenes Container */}
          <div className="relative flex-1 overflow-hidden p-3.5 flex flex-col justify-center">
            <AnimatePresence mode="wait">
              {/* SCENE 0: SWIPE-TO-TAKE DOSE GESTURE */}
              {currentScene === 0 && (
                <motion.div
                  key="scene-schedule"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-3"
                >
                  <div className="flex items-center justify-between px-1">
                    <span className="text-[10px] font-bold text-white/60 uppercase tracking-wider flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-primary" /> Today's Live Schedule
                    </span>
                    <span className="text-[9px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                      {cardSwiped ? "100% COMPLETE" : "67% COMPLETE"}
                    </span>
                  </div>

                  {/* Dose Card 1: Completed */}
                  <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-between opacity-80">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xs">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </div>
                      <div>
                        <p className="text-[11px] font-bold text-white leading-tight">Metformin 500mg</p>
                        <p className="text-[9px] text-white/50">Dev Kumar • 08:00 AM</p>
                      </div>
                    </div>
                    <span className="text-[8px] font-mono text-emerald-400 bg-emerald-500/20 px-1.5 py-0.5 rounded font-bold">
                      TAKEN
                    </span>
                  </div>

                  {/* Dose Card 2: Interactive Swipe Demonstration */}
                  <div className="relative">
                    {/* Simulated Touch Pointer Hand/Finger */}
                    {!cardSwiped && (
                      <motion.div
                        className="absolute z-30 pointer-events-none"
                        initial={{ left: 20, top: 22, opacity: 0 }}
                        animate={{
                          left: [20, 20, 180],
                          opacity: [0, 1, 1],
                        }}
                        transition={{ duration: 1.6, delay: 0.3, ease: "easeInOut" }}
                      >
                        <div className="w-7 h-7 rounded-full bg-white/70 border-2 border-emerald-400 shadow-[0_0_15px_#10b981] flex items-center justify-center backdrop-blur-xs">
                          <span className="w-2 h-2 rounded-full bg-emerald-500" />
                        </div>
                      </motion.div>
                    )}

                    {/* Draggable Card undergoing simulated swipe */}
                    <motion.div
                      animate={
                        cardSwiped
                          ? { x: 260, opacity: 0, scale: 0.9 }
                          : { x: [0, 0, 70], transition: { duration: 1.4, delay: 0.4 } }
                      }
                      transition={{ duration: 0.4 }}
                      className="p-3 rounded-xl bg-gradient-to-r from-card via-card to-emerald-500/10 border border-emerald-500/40 shadow-lg relative z-20"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[11px] font-black text-white uppercase tracking-tight">
                          Amoxicillin 250mg
                        </span>
                        <span className="text-[8px] font-bold bg-amber-500/20 text-amber-300 px-1.5 py-0.5 rounded font-mono">
                          DUE NOW
                        </span>
                      </div>
                      <p className="text-[9px] text-white/60">Aarav (Kid) • 02:00 PM</p>
                      <div className="mt-2 flex items-center justify-between text-[9px] text-emerald-400 font-bold border-t border-white/5 pt-1.5">
                        <span className="flex items-center gap-1">
                          <Check className="w-3 h-3" /> Swipe Right to Complete
                        </span>
                        <span className="font-mono text-white/40">2:00 PM</span>
                      </div>
                    </motion.div>

                    {/* Success Burst Overlay when swiped */}
                    {cardSwiped && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/50 text-center space-y-1 shadow-lg shadow-emerald-500/20"
                      >
                        <div className="w-8 h-8 rounded-full bg-emerald-500 text-black flex items-center justify-center mx-auto shadow-md">
                          <Check className="w-4 h-4 stroke-[3]" />
                        </div>
                        <p className="text-[11px] font-black text-emerald-400 uppercase tracking-tight">
                          Dose Confirmed!
                        </p>
                        <p className="text-[9px] text-white/70">Circle notified • Stock updated</p>
                      </motion.div>
                    )}
                  </div>

                  <p className="text-[9px] text-center text-white/40 font-mono pt-1">
                    Demo: Native swipe gestures with instant family sync
                  </p>
                </motion.div>
              )}

              {/* SCENE 1: CARE CIRCLE RADAR / ORBIT */}
              {currentScene === 1 && (
                <motion.div
                  key="scene-orbit"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-3 flex flex-col items-center justify-center"
                >
                  <div className="text-center">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-400">
                      Care Circle Galaxy
                    </p>
                    <p className="text-[9px] text-white/60">Real-time status halos for each member</p>
                  </div>

                  {/* Concentric Orbital Radar Simulation */}
                  <div className="relative w-44 h-44 flex items-center justify-center">
                    {/* Concentric rings */}
                    <div className="absolute inset-0 rounded-full border border-dashed border-emerald-500/20 animate-spin-slow" />
                    <div className="absolute inset-4 rounded-full border border-teal-500/20" />
                    <div className="absolute inset-10 rounded-full border border-dashed border-white/10" />

                    {/* Central Core (Head) */}
                    <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-400 p-0.5 shadow-[0_0_20px_#10b981] z-20 flex flex-col items-center justify-center text-black font-black text-[10px]">
                      <span>KUMAR</span>
                      <span className="text-[7px] font-mono">CORE</span>
                    </div>

                    {/* Orbiting Member 1: Anita (Mom) */}
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-0 flex items-start justify-center"
                    >
                      <div className="w-8 h-8 rounded-full bg-card border-2 border-emerald-400 shadow-[0_0_10px_#10b981] flex items-center justify-center text-[9px] font-bold text-white -translate-y-2">
                        <span>AK</span>
                      </div>
                    </motion.div>

                    {/* Orbiting Member 2: Aarav (Kid) */}
                    <motion.div
                      animate={{ rotate: -360 }}
                      transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-4 flex items-end justify-center"
                    >
                      <div className="w-7 h-7 rounded-full bg-card border-2 border-amber-400 shadow-[0_0_10px_#f59e0b] flex items-center justify-center text-[8px] font-bold text-white translate-y-1">
                        <span>AR</span>
                      </div>
                    </motion.div>

                    {/* Orbiting Member 3: Grandfather */}
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-8 flex items-center justify-start"
                    >
                      <div className="w-6 h-6 rounded-full bg-card border-2 border-emerald-400 flex items-center justify-center text-[8px] font-bold text-white -translate-x-1">
                        <span>GF</span>
                      </div>
                    </motion.div>
                  </div>

                  <div className="w-full flex items-center justify-around text-[9px] font-mono pt-1 border-t border-white/5">
                    <span className="text-emerald-400 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> 2 Complete
                    </span>
                    <span className="text-amber-400 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400" /> 1 Due Soon
                    </span>
                  </div>
                </motion.div>
              )}

              {/* SCENE 2: AI PRESCRIPTION SCANNER */}
              {currentScene === 2 && (
                <motion.div
                  key="scene-scanner"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-2.5"
                >
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="font-bold text-teal-300 uppercase tracking-wider flex items-center gap-1">
                      <ScanLine className="w-3 h-3" /> Cyberpunk AI OCR
                    </span>
                    <span className="text-[8px] font-mono bg-teal-500/20 text-teal-300 px-1.5 py-0.5 rounded animate-pulse">
                      AUTO-INGEST
                    </span>
                  </div>

                  {/* Camera Reticle Viewfinder */}
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-b from-teal-950/40 via-black to-black border border-teal-500/40 p-3 flex flex-col justify-between">
                    {/* Targeting Corner Brackets */}
                    <div className="absolute top-2 left-2 w-3.5 h-3.5 border-t-2 border-l-2 border-teal-400" />
                    <div className="absolute top-2 right-2 w-3.5 h-3.5 border-t-2 border-r-2 border-teal-400" />
                    <div className="absolute bottom-2 left-2 w-3.5 h-3.5 border-b-2 border-l-2 border-teal-400" />
                    <div className="absolute bottom-2 right-2 w-3.5 h-3.5 border-b-2 border-r-2 border-teal-400" />

                    {/* Animated Scanning Laser Beam */}
                    <motion.div
                      className="absolute left-2 right-2 h-0.5 bg-gradient-to-r from-transparent via-teal-400 to-transparent shadow-[0_0_10px_#2dd4bf]"
                      animate={{ top: ["12%", "88%", "12%"] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    />

                    {/* Bottle Silhouette in scanner */}
                    <div className="flex-1 flex flex-col items-center justify-center text-center">
                      <div className="w-14 h-16 rounded-lg bg-teal-500/10 border border-teal-400/30 flex flex-col items-center justify-center p-1 shadow-inner">
                        <Pill className="w-5 h-5 text-teal-300 mb-1" />
                        <span className="text-[7px] font-mono text-teal-200">Rx LABEL</span>
                      </div>
                    </div>

                    {/* OCR Results Pill Tag */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.8 }}
                      className="bg-black/80 backdrop-blur-md rounded-lg p-2 border border-teal-500/40 text-[9px] font-mono text-white flex items-center justify-between"
                    >
                      <div>
                        <p className="font-bold text-teal-300">METFORMIN HCl 500mg</p>
                        <p className="text-[8px] text-white/60">Twice daily • 30 tablets</p>
                      </div>
                      <span className="text-[8px] bg-teal-500/20 text-teal-300 px-1 rounded font-bold">
                        99.4%
                      </span>
                    </motion.div>
                  </div>

                  <p className="text-[9px] text-center text-white/50 font-mono">
                    Snap prescription photo &rarr; Instant schedule generation
                  </p>
                </motion.div>
              )}

              {/* SCENE 3: 3-SECOND SOS EMERGENCY BUTTON */}
              {currentScene === 3 && (
                <motion.div
                  key="scene-sos"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-3 text-center"
                >
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-rose-400 flex items-center justify-center gap-1">
                      <ShieldAlert className="w-3.5 h-3.5" /> Emergency Dispatch
                    </p>
                    <p className="text-[9px] text-white/60">3-second hold to avoid accidental triggers</p>
                  </div>

                  {/* Hold-to-Confirm Radial Ring Button */}
                  <div className="relative w-36 h-36 mx-auto flex items-center justify-center">
                    {/* Shockwave Radar Rings when holding */}
                    {sosProgress > 0 && (
                      <span className="absolute inset-0 rounded-full border-2 border-rose-500 animate-ping opacity-60" />
                    )}

                    {/* SVG Progress Ring */}
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="42" stroke="rgba(244,63,94,0.15)" strokeWidth="6" fill="none" />
                      <circle
                        cx="50"
                        cy="50"
                        r="42"
                        stroke="#f43f5e"
                        strokeWidth="6"
                        strokeDasharray="263.8"
                        strokeDashoffset={263.8 - (sosProgress / 100) * 263.8}
                        strokeLinecap="round"
                        fill="none"
                      />
                    </svg>

                    {/* Central Button */}
                    <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-rose-600 to-red-600 flex flex-col items-center justify-center text-white shadow-[0_0_25px_rgba(244,63,94,0.6)]">
                      <ShieldAlert className="w-6 h-6 animate-pulse" />
                      <span className="text-[10px] font-mono font-black mt-0.5">
                        {sosDispatched ? "DISPATCHED" : `HOLD (${Math.round(sosProgress)}%)`}
                      </span>
                    </div>
                  </div>

                  {/* GPS Coordinates Dispatch Tag */}
                  <div className="p-2 rounded-xl bg-rose-500/10 border border-rose-500/30 text-[9px] text-white/80">
                    <p className="font-bold text-rose-300 flex items-center justify-center gap-1">
                      <MapPin className="w-3 h-3 text-rose-400" /> Live GPS Coordinates Broadcast
                    </p>
                    <p className="text-[8px] text-white/50 mt-0.5 font-mono">
                      LAT: 28.6139° N • LON: 77.2090° E • Care Circle Alerted
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Bottom Dock Navigation in Phone */}
          <div className="relative z-40 bg-[#0d0e12] border-t border-white/10 px-3 pt-2 pb-1.5 flex items-center justify-between text-white/40">
            <button
              onClick={() => selectScene(0)}
              className={`flex flex-col items-center gap-0.5 ${currentScene === 0 ? "text-emerald-400" : ""}`}
            >
              <Calendar className="w-3.5 h-3.5" />
              <span className="text-[8px] font-semibold">Schedule</span>
            </button>
            <button
              onClick={() => selectScene(1)}
              className={`flex flex-col items-center gap-0.5 ${currentScene === 1 ? "text-emerald-400" : ""}`}
            >
              <Users className="w-3.5 h-3.5" />
              <span className="text-[8px] font-semibold">Circle</span>
            </button>
            <button
              onClick={() => selectScene(2)}
              className={`flex flex-col items-center gap-0.5 ${currentScene === 2 ? "text-emerald-400" : ""}`}
            >
              <ScanLine className="w-3.5 h-3.5" />
              <span className="text-[8px] font-semibold">Scanner</span>
            </button>
            <div className="flex flex-col items-center gap-0.5 opacity-50">
              <Pill className="w-3.5 h-3.5" />
              <span className="text-[8px] font-semibold">Cabinet</span>
            </div>
            <button
              onClick={() => selectScene(3)}
              className={`flex flex-col items-center gap-0.5 ${currentScene === 3 ? "text-rose-400" : ""}`}
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              <span className="text-[8px] font-semibold">SOS</span>
            </button>
          </div>

          {/* iOS Bottom Indicator Bar */}
          <div className="pb-1 bg-[#0d0e12]">
            <div className="w-24 h-1 bg-white/30 rounded-full mx-auto" />
          </div>
        </div>
      </div>

      {/* Video Player Controller (Timeline scrubber, Play/Pause, Sound) */}
      <div className="w-full mt-3 flex items-center justify-between gap-3 px-3 py-2 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md shadow-md text-white/70">
        <button
          onClick={togglePlay}
          className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition cursor-pointer"
          aria-label={isPlaying ? "Pause Demo" : "Play Demo"}
        >
          {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-white" />}
        </button>

        {/* Dynamic Timeline Scrubber Bar */}
        <div className="flex-1 flex flex-col gap-1">
          <div className="flex items-center justify-between text-[9px] font-mono text-white/60">
            <span className="font-bold text-emerald-400 truncate max-w-[170px]">
              {SCENES[currentScene].title}
            </span>
            <span>{Math.round(sceneProgress)}%</span>
          </div>
          <div className="w-full h-1 bg-white/15 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-75"
              style={{ width: `${sceneProgress}%` }}
            />
          </div>
        </div>

        <button
          onClick={() => setSoundEnabled(!soundEnabled)}
          className={`p-1.5 rounded-lg transition cursor-pointer ${
            soundEnabled ? "bg-emerald-500/20 text-emerald-400" : "bg-white/10 text-white/50 hover:text-white"
          }`}
          title={soundEnabled ? "Mute audio" : "Enable sound effects"}
          aria-label="Toggle Sound"
        >
          {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
        </button>
      </div>
    </div>
  );
}
