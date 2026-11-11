"use client";

import React, { useState, useRef } from "react";
import {
  Wifi,
  Battery,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  Sparkles,
} from "lucide-react";

interface SmartphoneDemoFrameProps {
  videoSrc?: string;
}

export function SmartphoneDemoFrame({
  videoSrc = "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260404_050931_6b868bbb-85a4-498d-921e-e815d5a55906.mp4",
}: SmartphoneDemoFrameProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const { currentTime, duration } = videoRef.current;
    if (duration > 0) {
      setProgress((currentTime / duration) * 100);
    }
  };

  return (
    <div className="relative flex flex-col items-center">
      {/* Top Floating Badge */}
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-4 shadow-xl z-20">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
        <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-1.5">
          <Sparkles className="w-3 h-3" /> Live App Demonstration
        </span>
      </div>

      {/* Floating Ambient Backlight Glow */}
      <div className="absolute -inset-4 bg-gradient-to-tr from-emerald-500/20 via-teal-500/10 to-transparent rounded-[3.5rem] blur-2xl pointer-events-none -z-10" />

      {/* Smartphone Chassis Container */}
      <div className="relative w-[300px] sm:w-[330px] md:w-[350px] aspect-[9/18.5] bg-[#121316] rounded-[3rem] p-2.5 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9),0_0_40px_rgba(16,185,129,0.18)] border-[6px] border-[#26282e] group">
        {/* Subtle Hardware Buttons Simulation */}
        <div className="absolute -left-[9px] top-24 w-[3px] h-8 bg-[#33363f] rounded-l-sm" />
        <div className="absolute -left-[9px] top-36 w-[3px] h-12 bg-[#33363f] rounded-l-sm" />
        <div className="absolute -left-[9px] top-52 w-[3px] h-12 bg-[#33363f] rounded-l-sm" />
        <div className="absolute -right-[9px] top-32 w-[3px] h-16 bg-[#33363f] rounded-r-sm" />

        {/* Glossy Reflection Gradient Overlay */}
        <div className="absolute inset-2.5 rounded-[2.3rem] overflow-hidden pointer-events-none z-30">
          <div className="absolute -top-32 -left-32 w-80 h-96 bg-gradient-to-br from-white/10 via-transparent to-transparent rotate-12 transform" />
        </div>

        {/* Inner OLED Display */}
        <div className="relative w-full h-full bg-black rounded-[2.3rem] overflow-hidden flex flex-col justify-between border border-white/5 select-none font-sans text-white">
          {/* Top Status Bar & Dynamic Island (Layered over the video) */}
          <div className="absolute top-0 left-0 right-0 z-40 pt-2 px-6 flex items-center justify-between text-[11px] font-semibold text-white/90 bg-gradient-to-b from-black/80 via-black/40 to-transparent pb-3">
            <span>9:41</span>
            {/* Dynamic Island */}
            <div className="w-24 h-5 bg-black rounded-full flex items-center justify-between px-2 border border-white/15 shadow-inner">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[9px] text-emerald-400 font-mono tracking-tight font-bold">LIVE HUB</span>
              <span className="w-2 h-2 rounded-full bg-[#1c1d22] border border-white/20" />
            </div>
            <div className="flex items-center gap-1.5">
              <Wifi className="w-3 h-3 text-white/90" />
              <Battery className="w-3.5 h-3.5 text-white/90" />
            </div>
          </div>

          {/* Proper Demonstration Video Playing Inside Mobile Screen */}
          <div className="relative w-full h-full overflow-hidden flex items-center justify-center bg-black cursor-pointer" onClick={togglePlay}>
            <video
              ref={videoRef}
              src={videoSrc}
              aria-label="Live Demonstration of Family Health Hub"
              className="w-full h-full object-cover"
              autoPlay
              loop
              muted={isMuted}
              playsInline
              onTimeUpdate={handleTimeUpdate}
            />

            {/* Play/Pause Center Indicator (Appears when paused) */}
            {!isPlaying && (
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center z-30 backdrop-blur-[2px]">
                <div className="w-14 h-14 rounded-full bg-emerald-500/90 text-black flex items-center justify-center shadow-lg shadow-emerald-500/30">
                  <Play className="w-6 h-6 fill-black ml-1" />
                </div>
              </div>
            )}

            {/* Video Controls Overlay Bar at bottom of screen */}
            <div className="absolute bottom-6 left-0 right-0 z-30 px-4 py-2 bg-gradient-to-t from-black/90 via-black/50 to-transparent flex items-center justify-between gap-3 text-white/80 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  togglePlay();
                }}
                className="p-1 rounded-full hover:bg-white/10 hover:text-white transition"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              </button>

              {/* Scrub / Progress Bar */}
              <div className="flex-1 h-1 bg-white/20 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-400 transition-all duration-100"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleMute();
                }}
                className="p-1 rounded-full hover:bg-white/10 hover:text-white transition"
              >
                {isMuted ? <VolumeX className="w-3.5 h-3.5 text-rose-400" /> : <Volume2 className="w-3.5 h-3.5 text-emerald-400" />}
              </button>
            </div>
          </div>

          {/* iOS / Modern Home Indicator Bar */}
          <div className="absolute bottom-1 left-0 right-0 z-40 flex justify-center pb-1 pointer-events-none">
            <div className="w-24 h-1 bg-white/40 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
}
