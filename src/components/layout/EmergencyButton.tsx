"use client";

import React, { useState, useRef, useEffect } from "react";
import { AlertTriangle, Radio } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useAddEmergencyAlert } from "@/hooks/use-health-data";
import { useAuth } from "@/hooks/use-auth";
import { toast } from "sonner";
import { sounds } from "@/lib/audio";

export function EmergencyButton() {
  const [open, setOpen] = useState(false);
  const [holding, setHolding] = useState(false);
  const [holdProgress, setHoldProgress] = useState(0); // 0 to 100
  const holdIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const sendAlert = useAddEmergencyAlert();
  const { user } = useAuth();

  const HOLD_DURATION_MS = 2500; // 2.5 seconds hold
  const TICK_INTERVAL_MS = 50;

  const handleEmergency = async () => {
    try {
      sounds.playAlert();
      // 1. Get Location (with 5-second timeout)
      const position = await new Promise<GeolocationPosition | null>((resolve) => {
        if (!navigator.geolocation) {
          resolve(null);
          return;
        }
        navigator.geolocation.getCurrentPosition(
          (pos) => resolve(pos),
          (err) => {
            console.error("Geolocation error:", err);
            resolve(null);
          },
          { timeout: 5000, enableHighAccuracy: true }
        );
      });

      let mapsUrl = "";
      let addressString = "Address identification failed (check Google Maps link)";

      if (position) {
        const { latitude, longitude } = position.coords;
        mapsUrl = `https://www.google.com/maps?q=${latitude},${longitude}`;

        // 2. Reverse Geocode (OpenStreetMap Nominatim)
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=18&addressdetails=1`,
            { headers: { "Accept-Language": "en-IN" } }
          );
          const data = await res.json();
          if (data && data.display_name) {
            addressString = data.display_name;
          }
        } catch (err) {
          console.error("Reverse geocoding failed:", err);
        }
      }

      // 3. Format Accurate India Standard Time (IST)
      const istTime = new Date().toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata",
        dateStyle: "medium",
        timeStyle: "medium",
      });

      const senderName =
        user?.user_metadata?.full_name || user?.email?.split("@")[0] || "A Family Member";

      // 4. Construct the high-impact message
      const richMessage =
        `🚨 EMERGENCY ALERT from ${senderName}\n\n` +
        `----------------------------------\n` +
        `⏰ TIME (IST):\n${istTime}\n\n` +
        `🏠 ADDRESS:\n${addressString}\n\n` +
        (mapsUrl ? `📍 GOOGLE MAPS:\n${mapsUrl}` : "📍 GPS COORDS: Unavailable");

      await sendAlert.mutateAsync({
        message: richMessage,
        type: "emergency",
      });

      toast.success("EMERGENCY ALERT BROADCAST!", {
        description: "All care circle members have been dispatched live coordinates via email & dashboard.",
        duration: 8000,
      });
      setOpen(false);
    } catch (err) {
      console.error("Emergency trigger error:", err);
      toast.error("Failed to send emergency alert.");
    }
  };

  // Hold-to-confirm touch / mouse handlers
  const startHold = () => {
    setHolding(true);
    let progress = 0;
    holdIntervalRef.current = setInterval(() => {
      progress += (TICK_INTERVAL_MS / HOLD_DURATION_MS) * 100;
      if (progress >= 100) {
        clearHold();
        handleEmergency();
      } else {
        setHoldProgress(progress);
      }
    }, TICK_INTERVAL_MS);
  };

  const cancelHold = () => {
    clearHold();
  };

  const clearHold = () => {
    if (holdIntervalRef.current) {
      clearInterval(holdIntervalRef.current);
      holdIntervalRef.current = null;
    }
    setHolding(false);
    setHoldProgress(0);
  };

  useEffect(() => {
    return () => {
      if (holdIntervalRef.current) clearInterval(holdIntervalRef.current);
    };
  }, []);

  return (
    <div className="relative inline-flex items-center">
      {/* Expanding Radar Shockwaves while holding */}
      {holding && (
        <span className="absolute -inset-2 rounded-full border-2 border-rose-500 animate-ping opacity-75 pointer-events-none" />
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <button
            onMouseDown={startHold}
            onMouseUp={cancelHold}
            onMouseLeave={cancelHold}
            onTouchStart={startHold}
            onTouchEnd={cancelHold}
            onClick={() => {
              if (holdProgress < 95) setOpen(true);
            }}
            className="group relative flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white shadow-lg shadow-rose-600/30 transition-all font-mono font-bold text-xs select-none active:scale-95 cursor-pointer overflow-hidden"
          >
            {/* Circular / Fill Progress Overlay */}
            {holding && (
              <div
                className="absolute inset-0 bg-white/30 backdrop-blur-xs transition-all pointer-events-none"
                style={{ width: `${holdProgress}%` }}
              />
            )}

            <Radio className={`h-3.5 w-3.5 ${holding ? "animate-spin" : "animate-pulse"}`} />
            <span className="hidden sm:inline tracking-wider uppercase text-[11px]">
              {holding ? `HOLD (${Math.round(holdProgress)}%)` : "SOS ALERT"}
            </span>
            <span className="sm:hidden text-[10px]">SOS</span>
          </button>
        </DialogTrigger>

        <DialogContent className="border-rose-500/50 bg-gradient-to-b from-card/95 to-background/95 backdrop-blur-2xl">
          <DialogHeader>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-2xl bg-rose-500/20 text-rose-500 border border-rose-500/30 flex items-center justify-center shrink-0 shadow-lg shadow-rose-500/20">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div>
                <DialogTitle className="text-rose-500 text-lg font-black tracking-tight uppercase">
                  Critical Care Emergency
                </DialogTitle>
                <p className="text-xs text-muted-foreground font-mono">
                  IMMEDIATE CAREGIVER DISPATCH PROTOCOL
                </p>
              </div>
            </div>
            <DialogDescription className="text-foreground/90 font-medium pt-3 text-xs leading-relaxed">
              Triggering this alert will broadcast your exact live GPS location, timestamp, and patient profile to all family members across dashboard notifications and emergency email relays.
            </DialogDescription>
          </DialogHeader>

          <DialogFooter className="gap-2 sm:gap-0 mt-2">
            <Button variant="outline" onClick={() => setOpen(false)} className="font-bold text-xs">
              Cancel
            </Button>
            <Button
              variant="emergency"
              onClick={handleEmergency}
              disabled={sendAlert.isPending}
              className="font-black text-xs gap-1.5 shadow-lg shadow-rose-600/30"
            >
              <Radio className="h-4 w-4" />
              {sendAlert.isPending ? "Broadcasting..." : "Confirm & Send Emergency SOS"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
