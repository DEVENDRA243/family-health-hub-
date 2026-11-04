"use client";

import React from "react";
import { motion } from "framer-motion";
import { Pill, Clock, AlertTriangle, PackagePlus, Trash2, MoreHorizontal, Sparkles, CheckCircle2, Sunrise, Sun, Moon } from "lucide-react";
import { useMedicineStock } from "@/hooks/use-medicine-stock";
import { Medicine } from "@/types/health";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

interface MedicineCabinetCardProps {
  medicine: Medicine & { members?: { name: string } };
  dosesTakenToday: number;
  totalDosesToday: number;
  isAdmin: boolean;
  onRefill: (medicine: Medicine) => void;
  onDelete: (id: string, name: string) => void;
}

export function MedicineCabinetCard({
  medicine,
  dosesTakenToday,
  totalDosesToday,
  isAdmin,
  onRefill,
  onDelete,
}: MedicineCabinetCardProps) {
  const { pillsRemaining, isLowStock, isOutOfStock, unit } = useMedicineStock(medicine.id);

  // Maximum standard bottle capacity is typically 30 or 60 pills
  const maxCapacity = 30;
  const fillPercent = Math.min(100, Math.max(0, Math.round((pillsRemaining / maxCapacity) * 100)));

  // Color theme for fluid fill level
  const fluidColor = isOutOfStock
    ? "from-rose-600 to-rose-400 shadow-rose-500/50"
    : isLowStock
    ? "from-amber-500 to-yellow-400 shadow-amber-500/50"
    : "from-emerald-500 to-teal-400 shadow-emerald-500/50";

  const fluidTextColor = isOutOfStock
    ? "text-rose-500"
    : isLowStock
    ? "text-amber-500"
    : "text-emerald-500";

  // Helper for timing icons
  const getTimingIcon = (timingStr: string) => {
    const isPM = timingStr.toLowerCase().includes("pm");
    const hour = parseInt(timingStr.split(":")[0], 10);
    if (!isPM || (isPM && hour === 12)) return Sunrise;
    if (isPM && hour < 5) return Sun;
    return Moon;
  };

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 350, damping: 25 }}
      className={`group relative overflow-hidden rounded-3xl border transition-all select-none p-5 sm:p-6 backdrop-blur-2xl ${
        isOutOfStock
          ? "border-rose-500/50 bg-gradient-to-br from-rose-500/10 via-card to-card shadow-lg shadow-rose-500/10"
          : isLowStock
          ? "border-amber-500/50 bg-gradient-to-br from-amber-500/10 via-card to-card shadow-lg shadow-amber-500/10"
          : "border-border/80 bg-gradient-to-br from-card/95 via-card/70 to-background/95 hover:border-primary/40 shadow-md"
      }`}
    >
      {/* Ambient background glow on low stock */}
      {isLowStock && (
        <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-amber-500/15 blur-2xl animate-pulse" />
      )}
      {isOutOfStock && (
        <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-rose-500/20 blur-2xl animate-pulse" />
      )}

      <div className="flex items-start justify-between gap-4">
        {/* Left: 3D Capsule Inventory Gauge Meter */}
        <div className="relative flex flex-col items-center shrink-0">
          <div className="relative h-28 w-11 rounded-full border-2 border-border/80 bg-muted/40 p-1 flex flex-col justify-end overflow-hidden shadow-inner">
            {/* Animated Liquid / Capsule Fluid Fill */}
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: `${fillPercent}%` }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className={`w-full rounded-b-full bg-gradient-to-t ${fluidColor} shadow-md`}
            />

            {/* Pill Icon Floating in Center of Capsule */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <Pill className={`h-5 w-5 ${fillPercent > 35 ? "text-white" : "text-muted-foreground"} transition-colors opacity-90`} />
            </div>

            {/* Measurement Graduations */}
            <div className="absolute left-1 right-1 top-4 h-[1px] bg-foreground/15" />
            <div className="absolute left-1 right-1 top-10 h-[1px] bg-foreground/15" />
            <div className="absolute left-1 right-1 top-16 h-[1px] bg-foreground/15" />
          </div>

          <span className={`text-[10px] font-mono font-black mt-1.5 ${fluidTextColor}`}>
            {pillsRemaining} {unit}
          </span>
        </div>

        {/* Center: Medicine Details & Prescriptions */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-base font-black uppercase tracking-tight text-foreground truncate">
              {medicine.name}
            </span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-primary/10 text-primary border border-primary/20 shrink-0 font-mono">
              {medicine.dosage}
            </span>
          </div>

          <p className="text-xs font-medium text-foreground/80 flex items-center gap-1.5">
            <span className="font-bold text-primary">{medicine.members?.name || "Family Member"}</span>
            <span className="text-muted-foreground">•</span>
            <span className="text-muted-foreground truncate">{medicine.instructions || "As prescribed"}</span>
          </p>

          {/* Timings with Day Icons */}
          <div className="flex flex-wrap items-center gap-1.5 mt-3">
            {medicine.timings?.map((timing, tIdx) => {
              const TimingIcon = getTimingIcon(timing);
              return (
                <span
                  key={tIdx}
                  className="inline-flex items-center gap-1 text-[11px] font-mono font-medium px-2 py-0.5 rounded-lg bg-card border border-border/80 shadow-xs text-foreground"
                >
                  <TimingIcon className="h-3 w-3 text-primary" />
                  {timing}
                </span>
              );
            })}
          </div>

          {/* Today's Intake Progress Tracker */}
          <div className="mt-4 pt-3 border-t border-border/50 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground font-mono">
                Today's Adherence:
              </span>
              <span
                className={`text-xs font-bold font-mono ${
                  dosesTakenToday === totalDosesToday && totalDosesToday > 0
                    ? "text-emerald-500"
                    : "text-primary"
                }`}
              >
                {dosesTakenToday}/{totalDosesToday} Taken
              </span>
            </div>

            {/* Quick 1-Click Refill Action when low */}
            {isLowStock || isOutOfStock ? (
              <button
                onClick={() => onRefill(medicine)}
                className="inline-flex items-center gap-1 text-[10px] font-bold uppercase font-mono px-2.5 py-1 rounded-lg bg-amber-500 text-black hover:bg-amber-400 transition-colors shadow-sm cursor-pointer"
              >
                <PackagePlus className="h-3 w-3" />
                Refill Bottle
              </button>
            ) : null}
          </div>
        </div>

        {/* Right: Administrative Dropdown Menu */}
        {isAdmin && (
          <div className="shrink-0 -mr-2 -mt-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-44">
                <DropdownMenuItem
                  className="gap-2 cursor-pointer font-bold text-primary focus:text-primary"
                  onClick={() => onRefill(medicine)}
                >
                  <PackagePlus className="h-4 w-4" />
                  Refill Stock
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="text-destructive focus:text-destructive gap-2 cursor-pointer font-bold"
                  onClick={() => onDelete(medicine.id, medicine.name)}
                >
                  <Trash2 className="h-4 w-4" />
                  Remove Prescription
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        )}
      </div>
    </motion.div>
  );
}

