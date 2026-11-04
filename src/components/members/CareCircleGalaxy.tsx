"use client";

import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { Heart, Users, Sparkles, ShieldCheck, CheckCircle2, Clock } from "lucide-react";
import { AvatarWithFallback } from "@/components/shared/AvatarWithFallback";
import { Member } from "@/types/health";

interface CareCircleGalaxyProps {
  members: Member[];
  familyName: string;
  selectedMemberId: string | null;
  onSelectMember: (id: string | null) => void;
}

export function CareCircleGalaxy({
  members = [],
  familyName = "Family Circle",
  selectedMemberId,
  onSelectMember,
}: CareCircleGalaxyProps) {
  // Compute circle status summary
  const circleStatus = useMemo(() => {
    const total = members.length;
    const connected = members.filter((m) => m.status === "connected").length;
    const invited = members.filter((m) => m.status === "invited").length;
    return { total, connected, invited };
  }, [members]);

  // Radius for the orbital ring (in pixels from center)
  // Generous radius ensures avatars sit well outside the center Core Hub
  const orbitRadius = 160;

  return (
    <div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-b from-card/95 via-card/60 to-background/95 backdrop-blur-2xl p-6 sm:p-8 shadow-2xl mb-8">
      {/* Ambient background lighting */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-64 w-64 rounded-full bg-primary/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-emerald-500/15 blur-3xl" />

      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-border/50">
        <div className="flex items-center gap-3">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/15 text-primary border border-primary/25 shadow-inner">
            <Users className="h-5 w-5" />
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500" />
            </span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-black tracking-tight text-foreground uppercase">
                Care Circle Galaxy
              </h2>
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                ORBITAL RADAR
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              Live interactive telemetry map for {familyName}
            </p>
          </div>
        </div>

        {/* Telemetry quick badges */}
        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="px-3 py-1 rounded-xl bg-card border border-border flex items-center gap-1.5 shadow-sm">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
            <span className="font-bold text-foreground">{circleStatus.total}</span>
            <span className="text-muted-foreground text-[11px]">Members</span>
          </span>
          {circleStatus.connected > 0 && (
            <span className="px-3 py-1 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-bold text-[11px] flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              {circleStatus.connected} Synced
            </span>
          )}
        </div>
      </div>

      {/* Galaxy Orbital Visualizer Stage */}
      <div className="relative my-8 flex items-center justify-center min-h-[420px] select-none">
        {/* Outer Dashed Orbit Track (diameter = 320px, radius = 160px) */}
        <div className="absolute h-[320px] w-[320px] rounded-full border border-dashed border-primary/30 pointer-events-none" />
        
        {/* Inner Guide Orbit Track (diameter = 220px, radius = 110px) */}
        <div className="absolute h-[220px] w-[220px] rounded-full border border-primary/15 pointer-events-none" />

        {/* Dynamic Rotating Glow Comet along Orbit */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute h-[320px] w-[320px] rounded-full pointer-events-none"
        >
          <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 h-3.5 w-3.5 rounded-full bg-emerald-400 shadow-[0_0_14px_#34d399]" />
        </motion.div>

        {/* Center Family Core Node */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="relative z-10 flex flex-col items-center justify-center h-28 w-28 rounded-full bg-gradient-to-tr from-primary to-emerald-500 p-0.5 shadow-2xl shadow-primary/30"
        >
          <div className="flex flex-col items-center justify-center h-full w-full rounded-full bg-card p-3 text-center shadow-inner">
            <Heart className="h-5 w-5 text-primary fill-primary/20 animate-pulse mb-1 shrink-0" />
            <span className="text-[11px] font-black uppercase tracking-tight text-foreground line-clamp-1 max-w-[90px]">
              {familyName}
            </span>
            <span className="text-[9px] font-mono font-bold text-muted-foreground mt-0.5">
              CORE HUB
            </span>
          </div>
        </motion.div>

        {/* Orbiting Family Members */}
        {members.map((member, idx) => {
          const totalMembers = members.length;
          // Calculate angle for even circular distribution
          const angle = (idx / totalMembers) * 2 * Math.PI - Math.PI / 2;
          const xPos = Math.round(Math.cos(angle) * orbitRadius);
          const yPos = Math.round(Math.sin(angle) * orbitRadius);

          const isSelected = selectedMemberId === member.id;
          const isConnected = member.status === "connected";
          const isInvited = member.status === "invited";

          return (
            <motion.div
              key={member.id}
              initial={{ scale: 0, opacity: 0, x: xPos, y: yPos }}
              animate={{ scale: 1, opacity: 1, x: xPos, y: yPos }}
              transition={{ delay: idx * 0.1, type: "spring", stiffness: 300, damping: 25 }}
              className="absolute z-20 flex items-center justify-center"
            >
              <button
                onClick={() => onSelectMember(isSelected ? null : member.id)}
                className="group relative flex flex-col items-center cursor-pointer focus:outline-none"
              >
                {/* Glowing Status Halo Ring */}
                <div
                  className={`relative p-1 rounded-full transition-all duration-300 ${
                    isSelected
                      ? "ring-4 ring-primary shadow-[0_0_20px_hsl(var(--primary))]"
                      : isConnected
                      ? "ring-2 ring-emerald-500/80 group-hover:ring-4 group-hover:ring-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.3)]"
                      : isInvited
                      ? "ring-2 ring-amber-500/80 border-dashed group-hover:ring-amber-400"
                      : "ring-2 ring-primary/40 group-hover:ring-primary"
                  }`}
                >
                  <AvatarWithFallback
                    name={member.name}
                    photoUrl={member.photo_url}
                    size="lg"
                  />

                  {/* Micro Status Beacon Icon */}
                  <div
                    className={`absolute -bottom-0.5 -right-0.5 h-4 w-4 rounded-full flex items-center justify-center text-white border-2 border-card ${
                      isConnected ? "bg-emerald-500" : isInvited ? "bg-amber-500" : "bg-primary"
                    }`}
                  >
                    {isConnected ? (
                      <CheckCircle2 className="h-2.5 w-2.5" />
                    ) : isInvited ? (
                      <Clock className="h-2.5 w-2.5" />
                    ) : (
                      <Sparkles className="h-2.5 w-2.5" />
                    )}
                  </div>
                </div>

                {/* Name Tag Pill */}
                <div
                  className={`mt-2 px-2.5 py-1 rounded-lg text-xs font-bold tracking-tight transition-all whitespace-nowrap shadow-lg ${
                    isSelected
                      ? "bg-primary text-primary-foreground scale-105"
                      : "bg-card/95 border border-border text-foreground group-hover:border-primary/50 group-hover:scale-105"
                  }`}
                >
                  {member.name}
                  {member.age ? ` (${member.age})` : ""}
                </div>
              </button>
            </motion.div>
          );
        })}
      </div>

      {/* Interactive Helper Footer */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-4 border-t border-border/50 text-xs">
        <span className="text-muted-foreground flex items-center gap-1.5 font-medium">
          <Sparkles className="h-3.5 w-3.5 text-primary shrink-0" />
          {selectedMemberId ? (
            <span className="text-foreground font-bold">
              Filtering by selected member •{" "}
              <button
                onClick={() => onSelectMember(null)}
                className="text-primary underline hover:text-primary/80 cursor-pointer"
              >
                Show All Members
              </button>
            </span>
          ) : (
            "Click any family member on the orbit to filter their health profile below"
          )}
        </span>

        {/* Legend */}
        <div className="flex items-center gap-3 text-[10px] font-mono text-muted-foreground self-end sm:self-auto">
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-sm shadow-emerald-500/50" />
            Connected
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-amber-500 shadow-sm shadow-amber-500/50" />
            Invited
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-primary shadow-sm shadow-primary/50" />
            Care Core
          </span>
        </div>
      </div>
    </div>
  );
}
