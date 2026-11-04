"use client";

import React, { useState } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { AvatarWithFallback } from "@/components/shared/AvatarWithFallback";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";
import { Clock, Check, X, Sparkles } from "lucide-react";
import { sounds } from "@/lib/audio";

interface DoseCardProps {
  memberName: string;
  memberPhoto?: string | null;
  medicineName: string;
  dosage: string;
  scheduledTime: string;
  instructions: string;
  status: "pending" | "taken" | "missed";
  onMarkTaken?: () => void;
  onMarkMissed?: () => void;
}

export function DoseCard({
  memberName,
  memberPhoto,
  medicineName,
  dosage,
  scheduledTime,
  instructions,
  status,
  onMarkTaken,
  onMarkMissed,
}: DoseCardProps) {
  const [justCompleted, setJustCompleted] = useState(false);
  const x = useMotionValue(0);

  // Background visual indicators that react dynamically to drag distance
  const greenOpacity = useTransform(x, [15, 80], [0, 1]);
  const redOpacity = useTransform(x, [-80, -15], [1, 0]);
  const cardScale = useTransform(x, [-100, 0, 100], [0.98, 1, 0.98]);

  const handleDragEnd = (_: unknown, info: { offset: { x: number } }) => {
    // Swiped right -> Mark Taken
    if (info.offset.x > 75 && onMarkTaken && status !== "taken") {
      triggerTaken();
    }
    // Swiped left -> Mark Missed
    else if (info.offset.x < -75 && onMarkMissed && status === "pending") {
      triggerMissed();
    }
  };

  const triggerTaken = () => {
    sounds.playSuccess();
    setJustCompleted(true);
    onMarkTaken?.();
    setTimeout(() => setJustCompleted(false), 1200);
  };

  const triggerMissed = () => {
    sounds.playAlert();
    onMarkMissed?.();
  };

  const isPending = status === "pending";
  const isMissed = status === "missed";
  const isTaken = status === "taken";

  return (
    <div className="relative overflow-hidden rounded-2xl group select-none">
      {/* Background Swipe Actions Layer */}
      {isPending && (
        <div className="absolute inset-0 flex items-center justify-between px-6 rounded-2xl pointer-events-none">
          {/* Swiping Right -> Mark Taken */}
          <motion.div
            style={{ opacity: greenOpacity }}
            className="flex items-center gap-2 text-emerald-500 font-bold font-mono text-xs"
          >
            <div className="h-8 w-8 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center">
              <Check className="h-4 w-4 text-emerald-500" />
            </div>
            <span>SWIPE TO TAKE</span>
          </motion.div>

          {/* Swiping Left -> Mark Missed */}
          <motion.div
            style={{ opacity: redOpacity }}
            className="flex items-center gap-2 text-rose-500 font-bold font-mono text-xs ml-auto"
          >
            <span>FLAG MISSED</span>
            <div className="h-8 w-8 rounded-full bg-rose-500/20 border border-rose-500/40 flex items-center justify-center">
              <X className="h-4 w-4 text-rose-500" />
            </div>
          </motion.div>
        </div>
      )}

      {/* Main Draggable Card Surface */}
      <motion.div
        drag={isPending ? "x" : false}
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.4}
        onDragEnd={handleDragEnd}
        style={{ x, scale: cardScale }}
        whileHover={{ y: -2 }}
        transition={{ type: "spring", stiffness: 400, damping: 28 }}
        className={`relative z-10 flex items-center gap-4 p-4 rounded-2xl border transition-colors ${
          isMissed
            ? "border-rose-500/40 bg-gradient-to-r from-rose-500/10 via-card to-card shadow-sm shadow-rose-500/5"
            : isTaken
            ? "border-emerald-500/30 bg-gradient-to-r from-emerald-500/5 via-card to-card opacity-90"
            : "border-border/80 bg-card hover:border-primary/40 shadow-sm"
        } ${justCompleted ? "ring-2 ring-emerald-500 animate-pulse" : ""}`}
      >
        <AvatarWithFallback name={memberName} photoUrl={memberPhoto} size="md" />

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <span className="font-black text-sm truncate tracking-tight uppercase text-foreground">
              {medicineName}
            </span>
            <StatusBadge status={status} />
            {justCompleted && (
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-500 animate-bounce">
                <Sparkles className="h-3 w-3" /> Logged!
              </span>
            )}
          </div>
          <p className="text-muted-foreground text-xs font-medium">
            {memberName} • {dosage}
          </p>
          <div className="flex items-center gap-3 mt-1.5 text-xs">
            <span className="caption flex items-center gap-1 font-bold text-primary">
              <Clock className="h-3 w-3" />
              {scheduledTime}
            </span>
            {instructions && (
              <span className="text-[11px] text-muted-foreground italic truncate">
                {instructions}
              </span>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        {(isPending || isMissed) && (
          <div className="flex items-center gap-2 shrink-0">
            {onMarkMissed && isPending && (
              <Button
                variant="outline"
                size="sm"
                className="shrink-0 text-xs font-semibold text-rose-500 border-rose-500/25 hover:bg-rose-500/10 hover:text-rose-600 rounded-xl"
                onClick={triggerMissed}
              >
                Not Taken
              </Button>
            )}
            {onMarkTaken && (
              <Button
                size="sm"
                className="shrink-0 gap-1.5 text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-600/20 rounded-xl"
                onClick={triggerTaken}
              >
                <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                Taken
              </Button>
            )}
          </div>
        )}
      </motion.div>
    </div>
  );
}
