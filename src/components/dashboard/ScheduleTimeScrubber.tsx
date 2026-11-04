"use client";

import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { Sun, Sunrise, Moon, Layers } from "lucide-react";
import { parse } from "date-fns";

export type TimeSlot = "all" | "morning" | "afternoon" | "evening";

interface ScheduleTimeScrubberProps {
  selectedSlot: TimeSlot;
  onSelectSlot: (slot: TimeSlot) => void;
  doses: Array<{ scheduled_time: string; status: string }>;
}

export function ScheduleTimeScrubber({
  selectedSlot,
  onSelectSlot,
  doses,
}: ScheduleTimeScrubberProps) {
  // Determine current time period to highlight the live hour
  const currentSlot = useMemo<TimeSlot>(() => {
    const currentHour = new Date().getHours();
    if (currentHour >= 5 && currentHour < 12) return "morning";
    if (currentHour >= 12 && currentHour < 17) return "afternoon";
    return "evening";
  }, []);

  // Compute counts for each time period
  const counts = useMemo(() => {
    const result = { all: doses.length, morning: 0, afternoon: 0, evening: 0 };

    doses.forEach((d) => {
      let t = parse(d.scheduled_time, "hh:mm a", new Date());
      if (isNaN(t.getTime())) {
        t = parse(d.scheduled_time, "h:mm a", new Date());
      }
      if (!isNaN(t.getTime())) {
        const hour = t.getHours();
        if (hour >= 5 && hour < 12) result.morning++;
        else if (hour >= 12 && hour < 17) result.afternoon++;
        else result.evening++;
      }
    });

    return result;
  }, [doses]);

  const slots = [
    {
      id: "all" as TimeSlot,
      label: "All Day",
      icon: Layers,
      count: counts.all,
    },
    {
      id: "morning" as TimeSlot,
      label: "Morning",
      sub: "6 AM – 12 PM",
      icon: Sunrise,
      count: counts.morning,
    },
    {
      id: "afternoon" as TimeSlot,
      label: "Afternoon",
      sub: "12 PM – 5 PM",
      icon: Sun,
      count: counts.afternoon,
    },
    {
      id: "evening" as TimeSlot,
      label: "Evening",
      sub: "5 PM – 12 AM",
      icon: Moon,
      count: counts.evening,
    },
  ];

  return (
    <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-muted/40 border border-border/60 overflow-x-auto no-scrollbar">
      {slots.map((slot) => {
        const isSelected = selectedSlot === slot.id;
        const isCurrentNow = currentSlot === slot.id && slot.id !== "all";
        const Icon = slot.icon;

        return (
          <button
            key={slot.id}
            onClick={() => onSelectSlot(slot.id)}
            className={`group relative flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
              isSelected
                ? "bg-card text-foreground shadow-sm border border-border"
                : "text-muted-foreground hover:text-foreground hover:bg-card/50"
            }`}
          >
            {/* Active Pill Glow */}
            {isSelected && (
              <motion.div
                layoutId="activeScrubberIndicator"
                className="absolute inset-0 rounded-xl bg-primary/10 border border-primary/30"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}

            <span className="relative z-10 flex items-center gap-1.5">
              <Icon className={`h-3.5 w-3.5 ${isSelected ? "text-primary" : "text-muted-foreground"}`} />
              <span>{slot.label}</span>
              {slot.count > 0 && (
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.2 rounded-md ${
                    isSelected
                      ? "bg-primary text-primary-foreground font-bold"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {slot.count}
                </span>
              )}
              {isCurrentNow && (
                <span className="relative flex h-1.5 w-1.5 ml-0.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}

