"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Pill, Activity, CheckCircle2, AlertTriangle, Clock, ChevronUp, ChevronDown, Sparkles } from "lucide-react";
import { useDoses } from "@/hooks/use-health-data";
import { format } from "date-fns";
import { Link } from "react-router-dom";

export function DynamicCareIsland() {
  const [expanded, setExpanded] = useState(false);
  const todayDate = format(new Date(), "yyyy-MM-dd");
  const { data: doses } = useDoses(todayDate);

  // Compute metrics
  const stats = useMemo(() => {
    if (!doses || doses.length === 0) {
      return { total: 0, taken: 0, pending: 0, missed: 0, nextDose: null };
    }

    const taken = doses.filter((d) => d.status === "taken").length;
    const missed = doses.filter((d) => d.status === "missed").length;
    const pendingList = doses.filter((d) => d.status === "pending");

    return {
      total: doses.length,
      taken,
      pending: pendingList.length,
      missed,
      nextDose: pendingList[0] || null,
    };
  }, [doses]);

  // If no doses scheduled today, don't clutter the screen
  if (stats.total === 0) return null;

  const isAllDone = stats.pending === 0 && stats.missed === 0 && stats.taken > 0;
  const hasAlert = stats.missed > 0;

  return (
    <div className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-50 select-none">
      <motion.div
        layout
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
        className={`relative overflow-hidden rounded-3xl border shadow-2xl backdrop-blur-2xl transition-all ${
          hasAlert
            ? "border-rose-500/40 bg-neutral-950/90 text-rose-300 shadow-rose-500/20"
            : isAllDone
            ? "border-emerald-500/40 bg-neutral-950/90 text-emerald-300 shadow-emerald-500/20"
            : "border-primary/40 bg-neutral-950/90 text-white shadow-primary/20"
        }`}
      >
        {/* Glow backdrop */}
        <div
          className={`pointer-events-none absolute -inset-1 blur-xl opacity-30 ${
            hasAlert ? "bg-rose-500" : isAllDone ? "bg-emerald-500" : "bg-primary"
          }`}
        />

        {/* Compact Island Pill (Always visible) */}
        <motion.div
          layout="position"
          onClick={() => setExpanded(!expanded)}
          className="relative z-10 flex items-center gap-3 px-3.5 py-2 cursor-pointer hover:opacity-95 transition-opacity"
        >
          {/* Animated Status Beacon */}
          <div className="relative flex h-7 w-7 items-center justify-center rounded-xl bg-white/10 border border-white/15 shrink-0">
            {hasAlert ? (
              <AlertTriangle className="h-3.5 w-3.5 text-rose-400 animate-pulse" />
            ) : isAllDone ? (
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
            ) : (
              <Pill className="h-3.5 w-3.5 text-primary" />
            )}
            <span className="absolute -top-0.5 -right-0.5 flex h-2 w-2">
              <span
                className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                  hasAlert ? "bg-rose-400" : isAllDone ? "bg-emerald-400" : "bg-primary"
                }`}
              />
              <span
                className={`relative inline-flex rounded-full h-2 w-2 ${
                  hasAlert ? "bg-rose-500" : isAllDone ? "bg-emerald-500" : "bg-primary"
                }`}
              />
            </span>
          </div>

          {/* Quick Pill Status Text */}
          <div className="flex items-center gap-2 text-xs font-mono font-bold tracking-tight">
            {hasAlert ? (
              <span className="text-rose-400">{stats.missed} Missed Dose{stats.missed > 1 ? "s" : ""}</span>
            ) : isAllDone ? (
              <span className="text-emerald-400">All {stats.total} Doses Complete!</span>
            ) : (
              <span>
                {stats.taken}/{stats.total} Taken
                {stats.nextDose && (
                  <span className="hidden sm:inline text-white/60 ml-2 font-normal font-sans text-[11px]">
                    • Next: {stats.nextDose.medicines?.name} ({stats.nextDose.scheduled_time})
                  </span>
                )}
              </span>
            )}
          </div>

          <div className="ml-1 text-white/50 hover:text-white transition-colors">
            {expanded ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
          </div>
        </motion.div>

        {/* Expanded Telemetry Drawer */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="relative z-10 border-t border-white/10 px-4 py-3 space-y-3 min-w-[260px] text-xs"
            >
              <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-white/50">
                <span>Care Telemetry</span>
                <span className="text-emerald-400 flex items-center gap-1 font-bold">
                  <Activity className="h-3 w-3" /> LIVE SYNC
                </span>
              </div>

              {/* Next dose spotlight */}
              {stats.nextDose ? (
                <div className="rounded-xl bg-white/5 border border-white/10 p-2.5 space-y-1">
                  <span className="text-[10px] font-mono text-primary font-bold uppercase block">
                    Upcoming Dose
                  </span>
                  <p className="font-bold text-white text-xs truncate">
                    {stats.nextDose.medicines?.name}
                    <span className="font-normal text-white/60 text-[11px] ml-1">
                      ({stats.nextDose.medicines?.dosage})
                    </span>
                  </p>
                  <div className="flex items-center justify-between text-[10px] text-white/60 pt-0.5">
                    <span>For: {stats.nextDose.medicines?.members?.name || "Member"}</span>
                    <span className="flex items-center gap-1 text-primary font-mono font-bold">
                      <Clock className="h-2.5 w-2.5" />
                      {stats.nextDose.scheduled_time}
                    </span>
                  </div>
                </div>
              ) : isAllDone ? (
                <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/20 p-2.5 flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-emerald-400 shrink-0" />
                  <p className="text-[11px] text-emerald-300 font-medium">
                    All scheduled medications have been safely logged today!
                  </p>
                </div>
              ) : null}

              {/* Quick Jump Link */}
              <Link
                to="/"
                onClick={() => setExpanded(false)}
                className="block text-center rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground py-1.5 font-bold font-mono text-[11px] transition-colors"
              >
                OPEN CONTROL HUB →
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

