"use client";

import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Clock, AlertTriangle, Activity, Sparkles, ShieldCheck } from "lucide-react";

interface BiometricHealthHUDProps {
  stats: {
    total: number;
    taken: number;
    upcoming: number;
    missed: number;
  };
  todayFormatted?: string;
  className?: string;
}

export function BiometricHealthHUD({
  stats,
  todayFormatted,
  className = "",
}: BiometricHealthHUDProps) {
  const { total, taken, upcoming, missed } = stats;

  // Calculate adherence rates
  const adherenceRate = useMemo(() => {
    if (total === 0) return 100;
    return Math.round((taken / total) * 100);
  }, [total, taken]);

  const upcomingRate = useMemo(() => {
    if (total === 0) return 0;
    return Math.round((upcoming / total) * 100);
  }, [total, upcoming]);

  const missedRate = useMemo(() => {
    if (total === 0) return 0;
    return Math.round((missed / total) * 100);
  }, [total, missed]);

  // SVG Concentric Ring Config
  const size = 180;
  const strokeWidth = 10;
  const center = size / 2;

  // Outer Ring: Taken (Emerald)
  const rOuter = center - strokeWidth;
  const circOuter = 2 * Math.PI * rOuter;
  const offsetOuter = circOuter - (adherenceRate / 100) * circOuter;

  // Middle Ring: Upcoming (Amber)
  const rMid = rOuter - strokeWidth - 4;
  const circMid = 2 * Math.PI * rMid;
  const offsetMid = circMid - (upcomingRate / 100) * circMid;

  // Inner Ring: Missed (Rose)
  const rInner = rMid - strokeWidth - 4;
  const circInner = 2 * Math.PI * rInner;
  const offsetInner = circInner - (missedRate / 100) * circInner;

  const isPerfect = total > 0 && missed === 0 && upcoming === 0;

  return (
    <div
      className={`relative overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-card/90 via-card/60 to-background/90 backdrop-blur-2xl p-6 shadow-2xl transition-all duration-300 hover:border-primary/40 ${className}`}
    >
      {/* Ambient background glow */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-emerald-500/10 blur-3xl" />

      {/* Header bar with Live ECG Line */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-border/50">
        <div className="flex items-center gap-3">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/15 text-primary border border-primary/25 shadow-inner">
            <Activity className="h-5 w-5 animate-pulse" />
            <span className="absolute -top-0.5 -right-0.5 flex h-3 w-3">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${missed > 0 ? "bg-rose-500" : "bg-emerald-500"} opacity-75`} />
              <span className={`relative inline-flex rounded-full h-3 w-3 ${missed > 0 ? "bg-rose-500" : "bg-emerald-500"}`} />
            </span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black uppercase tracking-widest text-foreground">
                Biometric Health Command
              </span>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-bold text-primary border border-primary/20">
                LIVE HUD
              </span>
            </div>
            <p className="text-[11px] text-muted-foreground font-medium">
              {todayFormatted ? `Real-time sync • ${todayFormatted}` : "Active Circle Synchronization"}
            </p>
          </div>
        </div>

        {/* Dynamic ECG Heartbeat Monitor Line */}
        <div className="hidden sm:flex items-center gap-3 bg-muted/40 border border-border/60 rounded-2xl px-3 py-1.5 backdrop-blur-md">
          <span className="text-[10px] font-bold text-muted-foreground tracking-wider uppercase">
            Vitals Pulse
          </span>
          <svg className="w-24 h-6 stroke-emerald-500 fill-none" viewBox="0 0 100 24">
            <motion.path
              d="M0 12 L20 12 L25 5 L30 19 L35 12 L45 12 L50 2 L55 22 L60 12 L80 12 L85 8 L90 16 L95 12 L100 12"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0.3 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </svg>
          <span className={`text-[10px] font-black uppercase ${missed > 0 ? "text-rose-500" : "text-emerald-500"}`}>
            {missed > 0 ? "Check Alert" : "Optimal"}
          </span>
        </div>
      </div>

      {/* Main HUD Body: Concentric Rings + Stats Cards */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Apple Health Style Concentric Rings Visualizer */}
        <div className="md:col-span-5 flex flex-col items-center justify-center p-3 relative">
          <div className="relative flex items-center justify-center">
            <svg width={size} height={size} className="transform -rotate-90">
              <defs>
                <linearGradient id="hudEmeraldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#10b981" />
                  <stop offset="100%" stopColor="#059669" />
                </linearGradient>
                <linearGradient id="hudAmberGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#d97706" />
                </linearGradient>
                <linearGradient id="hudRoseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f43f5e" />
                  <stop offset="100%" stopColor="#e11d48" />
                </linearGradient>
              </defs>

              {/* Background Tracks */}
              <circle
                cx={center}
                cy={center}
                r={rOuter}
                stroke="currentColor"
                strokeWidth={strokeWidth}
                fill="none"
                className="text-emerald-500/15"
              />
              <circle
                cx={center}
                cy={center}
                r={rMid}
                stroke="currentColor"
                strokeWidth={strokeWidth}
                fill="none"
                className="text-amber-500/15"
              />
              <circle
                cx={center}
                cy={center}
                r={rInner}
                stroke="currentColor"
                strokeWidth={strokeWidth}
                fill="none"
                className="text-rose-500/15"
              />

              {/* Animated Progress Rings */}
              <motion.circle
                cx={center}
                cy={center}
                r={rOuter}
                stroke="url(#hudEmeraldGrad)"
                strokeWidth={strokeWidth}
                strokeDasharray={circOuter}
                initial={{ strokeDashoffset: circOuter }}
                animate={{ strokeDashoffset: offsetOuter }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                strokeLinecap="round"
                fill="none"
              />
              <motion.circle
                cx={center}
                cy={center}
                r={rMid}
                stroke="url(#hudAmberGrad)"
                strokeWidth={strokeWidth}
                strokeDasharray={circMid}
                initial={{ strokeDashoffset: circMid }}
                animate={{ strokeDashoffset: offsetMid }}
                transition={{ duration: 1.4, ease: "easeOut", delay: 0.1 }}
                strokeLinecap="round"
                fill="none"
              />
              <motion.circle
                cx={center}
                cy={center}
                r={rInner}
                stroke="url(#hudRoseGrad)"
                strokeWidth={strokeWidth}
                strokeDasharray={circInner}
                initial={{ strokeDashoffset: circInner }}
                animate={{ strokeDashoffset: offsetInner }}
                transition={{ duration: 1.6, ease: "easeOut", delay: 0.2 }}
                strokeLinecap="round"
                fill="none"
              />
            </svg>

            {/* Inner Ring Center Counter */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
              <span className="text-3xl font-black tracking-tight text-foreground">
                {adherenceRate}%
              </span>
              <span className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground">
                Adherence
              </span>
            </div>
          </div>

          {/* Quick ring legend */}
          <div className="flex items-center gap-4 mt-3 text-[11px] font-semibold text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-sm shadow-emerald-500/50" />
              Taken
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-amber-500 shadow-sm shadow-amber-500/50" />
              Pending
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-rose-500 shadow-sm shadow-rose-500/50" />
              Missed
            </span>
          </div>
        </div>

        {/* Next-Level Bento Metric Cards */}
        <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Taken Card */}
          <motion.div
            whileHover={{ y: -3, scale: 1.02 }}
            className="group relative overflow-hidden rounded-2xl border border-emerald-500/25 bg-gradient-to-b from-emerald-500/10 via-card to-card p-4 shadow-sm transition-all"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                Completed
              </span>
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
            </div>
            <div className="mt-2 flex items-baseline gap-1.5">
              <span className="text-3xl font-black text-foreground">{taken}</span>
              <span className="text-xs text-muted-foreground font-medium">/ {total}</span>
            </div>
            {/* Mini Progress Bar */}
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-emerald-500/20">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                style={{ width: `${total ? (taken / total) * 100 : 0}%` }}
              />
            </div>
            <p className="mt-2 text-[10px] text-muted-foreground font-medium">
              {adherenceRate}% of daily routine done
            </p>
          </motion.div>

          {/* Pending Card */}
          <motion.div
            whileHover={{ y: -3, scale: 1.02 }}
            className="group relative overflow-hidden rounded-2xl border border-amber-500/25 bg-gradient-to-b from-amber-500/10 via-card to-card p-4 shadow-sm transition-all"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase tracking-wider text-amber-600 dark:text-amber-400">
                Scheduled
              </span>
              <Clock className="h-4 w-4 text-amber-500" />
            </div>
            <div className="mt-2 flex items-baseline gap-1.5">
              <span className="text-3xl font-black text-foreground">{upcoming}</span>
              <span className="text-xs text-muted-foreground font-medium">remaining</span>
            </div>
            {/* Mini Progress Bar */}
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-amber-500/20">
              <div
                className="h-full rounded-full bg-amber-500 transition-all duration-500"
                style={{ width: `${total ? (upcoming / total) * 100 : 0}%` }}
              />
            </div>
            <p className="mt-2 text-[10px] text-muted-foreground font-medium">
              Awaiting scheduled time
            </p>
          </motion.div>

          {/* Missed Card */}
          <motion.div
            whileHover={{ y: -3, scale: 1.02 }}
            className={`group relative overflow-hidden rounded-2xl border ${
              missed > 0 ? "border-rose-500/40 bg-gradient-to-b from-rose-500/15 via-card to-card" : "border-border/60 bg-card"
            } p-4 shadow-sm transition-all`}
          >
            <div className="flex items-center justify-between">
              <span className={`text-[10px] font-black uppercase tracking-wider ${missed > 0 ? "text-rose-500" : "text-muted-foreground"}`}>
                Needs Care
              </span>
              <AlertTriangle className={`h-4 w-4 ${missed > 0 ? "text-rose-500 animate-bounce" : "text-muted-foreground"}`} />
            </div>
            <div className="mt-2 flex items-baseline gap-1.5">
              <span className={`text-3xl font-black ${missed > 0 ? "text-rose-500" : "text-foreground"}`}>
                {missed}
              </span>
              <span className="text-xs text-muted-foreground font-medium">missed</span>
            </div>
            {/* Mini Progress Bar */}
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-rose-500/20">
              <div
                className="h-full rounded-full bg-rose-500 transition-all duration-500"
                style={{ width: `${total ? (missed / total) * 100 : 0}%` }}
              />
            </div>
            <p className="mt-2 text-[10px] text-muted-foreground font-medium">
              {missed > 0 ? "Immediate follow-up advised" : "Zero missed doses"}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Motivational Care Banner */}
      <div className="mt-5 flex items-center justify-between rounded-xl bg-primary/5 border border-primary/15 px-4 py-2.5 text-xs">
        <div className="flex items-center gap-2">
          {isPerfect ? (
            <>
              <Sparkles className="h-4 w-4 text-emerald-500 shrink-0" />
              <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                Flawless execution! All family members are 100% up to date on today's health routine.
              </span>
            </>
          ) : missed > 0 ? (
            <>
              <AlertTriangle className="h-4 w-4 text-rose-500 shrink-0" />
              <span className="font-semibold text-rose-600 dark:text-rose-400">
                Action required: Check on circle members with overdue medication doses today.
              </span>
            </>
          ) : (
            <>
              <ShieldCheck className="h-4 w-4 text-primary shrink-0" />
              <span className="font-medium text-foreground/80">
                Circle routine active. {upcoming} scheduled dose{upcoming === 1 ? "" : "s"} upcoming today.
              </span>
            </>
          )}
        </div>
        <span className="hidden sm:inline font-mono font-bold text-[11px] text-primary">
          FAMILY CARE PROTOCOL ACTIVE
        </span>
      </div>
    </div>
  );
}

