import { useState } from "react";
import { BiometricHealthHUD } from "@/components/dashboard/BiometricHealthHUD";
import { ScheduleTimeScrubber, TimeSlot } from "@/components/dashboard/ScheduleTimeScrubber";
import { DoseCard } from "@/components/dashboard/DoseCard";
import { CheckupCard } from "@/components/dashboard/CheckupCard";
import { SmartPillScanner } from "@/components/dashboard/SmartPillScanner";
import { AllergyScanner } from "@/components/dashboard/AllergyScanner";
import { CalendarDays, Loader2, CheckCircle2, AlertCircle, History, Stethoscope, PackagePlus, HelpCircle, Sparkles } from "lucide-react";
import { SkeletonDashboard } from "@/components/shared/SkeletonCard";
import { format, isPast, parse, isSameDay, parseISO } from "date-fns";
import { useMedicines, useDoses, useUpdateDoseStatus, useCheckups, useUpdateCheckupStatus } from "@/hooks/use-health-data";
import { useLowStockMedicines } from "@/hooks/use-medicine-stock";
import { toast } from "sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import HowItWorks, { Step } from "@/components/ui/how-it-works";

export default function Dashboard() {
  const todayDate = format(new Date(), "yyyy-MM-dd");
  const todayFormatted = format(new Date(), "EEEE, MMMM d, yyyy");
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<TimeSlot>("all");
  const [sampleDoseStatus, setSampleDoseStatus] = useState<"pending" | "taken" | "missed">("pending");

  const { data: medicines } = useMedicines();
  const lowStockList = useLowStockMedicines(medicines);
  const { data: doses, isLoading: isDosesLoading, error: dosesError } = useDoses(todayDate);
  const { data: checkups, isLoading: isCheckupsLoading, error: checkupsError } = useCheckups();
  const updateStatus = useUpdateDoseStatus();
  const updateCheckupStatus = useUpdateCheckupStatus();

  const handleMarkTaken = async (doseId: string, medicineName: string, memberName: string, currentStatus?: 'pending' | 'taken' | 'missed') => {
    try {
      await updateStatus.mutateAsync({ id: doseId, status: 'taken', previousStatus: currentStatus });
      toast.success(`${memberName} marked ${medicineName} as TAKEN!`, {
        description: `Logged at ${format(new Date(), "hh:mm a")}`,
        icon: <CheckCircle2 className="h-5 w-5 text-success" />,
      });
    } catch (err) {
      toast.error("Failed to update status.");
    }
  };

  const handleMarkMissed = async (doseId: string, medicineName: string, memberName: string, currentStatus?: 'pending' | 'taken' | 'missed') => {
    try {
      await updateStatus.mutateAsync({ id: doseId, status: 'missed', previousStatus: currentStatus });
      toast.error(`${memberName} marked ${medicineName} as NOT TAKEN!`, {
        description: `Logged at ${format(new Date(), "hh:mm a")}`,
        icon: <AlertCircle className="h-5 w-5 text-destructive" />,
      });
    } catch (err) {
      toast.error("Failed to update status.");
    }
  };

  const handleMarkCheckupCompleted = async (checkupId: string, title: string, memberName: string) => {
    try {
      await updateCheckupStatus.mutateAsync({ id: checkupId, status: 'completed' });
      toast.success(`${memberName}'s ${title} marked as COMPLETED!`, {
        icon: <CheckCircle2 className="h-5 w-5 text-success" />,
      });
    } catch (err) {
      toast.error("Failed to update checkup status.");
    }
  };

  const handleMarkCheckupMissed = async (checkupId: string, title: string, memberName: string) => {
    try {
      await updateCheckupStatus.mutateAsync({ id: checkupId, status: 'missed' });
      toast.error(`${memberName}'s ${title} marked as NOT DONE!`, {
        description: `Logged at ${format(new Date(), "hh:mm a")}`,
        icon: <AlertCircle className="h-5 w-5 text-destructive" />,
      });
    } catch (err) {
      toast.error("Failed to update checkup status.");
    }
  };

  if (isDosesLoading || isCheckupsLoading) {
    return <SkeletonDashboard />;
  }

  if (dosesError || checkupsError) {
    return (
      <div className="p-4 text-destructive bg-destructive/10 rounded-lg">
        <p className="font-bold">Error loading dashboard data:</p>
        <p className="text-sm">{(dosesError as Error)?.message || (checkupsError as Error)?.message || "Unknown error"}</p>
      </div>
    );
  }

  // Auto-identify missed checkups (if time is past and still upcoming)
  const processedCheckups = checkups?.map(checkup => {
    // FORCE UPDATE: Using new Date() for more reliable local time comparison
    const scheduledTime = new Date(checkup.scheduled_date);
    const now = new Date();

    // If it's today and the time has passed, mark as missed
    if (checkup.status === 'upcoming' && scheduledTime < now) {
      return { ...checkup, status: 'missed' as const };
    }
    return checkup;
  }) || [];

  // Filter today's checkups from processed list
  const todayCheckups = processedCheckups
    .filter(checkup => isSameDay(parseISO(checkup.scheduled_date), new Date()))
    .sort((a, b) => {
      const order = { missed: 0, pending: 1, completed: 2 };
      const statusA = a.status === 'upcoming' ? 'pending' : a.status;
      const statusB = b.status === 'upcoming' ? 'pending' : b.status;
      return order[statusA as keyof typeof order] - order[statusB as keyof typeof order];
    });

  // Auto-identify missed doses (if time is past and still pending)
  const processedDoses = doses?.map(dose => {
    let doseTime = parse(dose.scheduled_time, "hh:mm a", new Date());
    if (isNaN(doseTime.getTime())) {
      doseTime = parse(dose.scheduled_time, "h:mm a", new Date());
    }
    if (dose.status === 'pending' && !isNaN(doseTime.getTime()) && isPast(doseTime)) {
      return { ...dose, status: 'missed' as const };
    }
    return dose;
  }) || [];

  const sortedSchedules = [...processedDoses].sort((a, b) => {
    const order = { missed: 0, pending: 1, taken: 2 };
    return order[a.status as keyof typeof order] - order[b.status as keyof typeof order];
  });

  const filteredSchedules = selectedTimeSlot === "all"
    ? sortedSchedules
    : sortedSchedules.filter((dose) => {
        let t = parse(dose.scheduled_time, "hh:mm a", new Date());
        if (isNaN(t.getTime())) {
          t = parse(dose.scheduled_time, "h:mm a", new Date());
        }
        if (isNaN(t.getTime())) return true;
        const hour = t.getHours();
        if (selectedTimeSlot === "morning") return hour >= 5 && hour < 12;
        if (selectedTimeSlot === "afternoon") return hour >= 12 && hour < 17;
        if (selectedTimeSlot === "evening") return hour >= 17 || hour < 5;
        return true;
      });

  const stats = {
    total: processedDoses.length + todayCheckups.length,
    taken: processedDoses.filter((s) => s.status === "taken").length + todayCheckups.filter(c => c.status === 'completed').length,
    missedMedicines: processedDoses.filter((s) => s.status === "missed").length,
    missedCheckups: processedCheckups.filter((c) => c.status === "missed").length,
    upcoming: processedDoses.filter((s) => s.status === "pending").length + todayCheckups.filter(c => c.status === 'upcoming').length,
  };

  const missedCount = stats.missedMedicines + stats.missedCheckups;

  const recentTaken = processedDoses
    .filter(d => d.status === 'taken')
    .slice(0, 3);

  const recentCheckups = processedCheckups
    .filter(c => c.status === 'completed' || c.status === 'missed')
    .sort((a, b) => new Date(b.scheduled_date).getTime() - new Date(a.scheduled_date).getTime())
    .slice(0, 3);

  // Get details of missed items for the alert bar
  const missedDoseDetails = processedDoses
    .filter(d => d.status === 'missed')
    .map(d => `${d.medicines?.members?.name || 'Family Member'} (${d.medicines?.name || 'Medicine'})`);

  const missedCheckupDetails = processedCheckups
    .filter(c => c.status === 'missed')
    .map(c => `${c.members?.name || 'Family Member'} (${c.title || 'Checkup'})`);

  const allMissedDetails = [...missedDoseDetails, ...missedCheckupDetails];

  // Side Panel for the Head of the Family
  return (
    <div className="space-y-6 max-w-5xl grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h1 className="page-title text-2xl font-bold">Family Health Control</h1>
            <p className="caption flex items-center gap-1.5 mt-1 font-bold text-primary uppercase tracking-wider">
              <CalendarDays className="h-3.5 w-3.5" />
              LIVE MONITORING: {todayFormatted}
            </p>
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="gap-1.5 text-xs font-semibold rounded-xl border-primary/20 hover:bg-primary/10 hover:text-primary transition-all shrink-0"
              >
                <HelpCircle className="h-4 w-4 text-primary" />
                <span className="hidden sm:inline">How To Execute</span>
                <span className="sm:hidden">Guide</span>
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-4 sm:p-8">
              <DialogHeader>
                <DialogTitle className="text-xl font-bold flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-primary" />
                  How To Execute Your Daily Care Circle
                </DialogTitle>
                <DialogDescription>
                  Step-by-step roadmap for logging medicines, tracking adherence, scanning prescriptions, and maintaining family safety.
                </DialogDescription>
              </DialogHeader>
              <div className="mt-2">
                <HowItWorks
                  features={[
                    {
                      title: "Confirm Daily Prescriptions",
                      description: "Mark pills as 'Taken' or 'Missed' in the Today's Schedule feed. Notifications update circle members instantly.",
                      colorTheme: "orange",
                    },
                    {
                      title: "Smart Pill Scanner",
                      description: "Click 'Scan Prescription' to automatically ingest medicine names, frequency, and refills via OCR & AI.",
                      colorTheme: "blue",
                    },
                    {
                      title: "Monitor Checkups",
                      description: "Track pediatrician visits, dental cleanings, or geriatric blood pressure follow-ups with scheduled reminders.",
                      colorTheme: "purple",
                    },
                    {
                      title: "Refill Stock Alerts",
                      description: "Watch inventory gauges. When pills drop below 5 doses, auto-alerts signal the head caregiver to restock.",
                      colorTheme: "orange",
                    },
                    {
                      title: "Trigger Emergency SOS",
                      description: "Use the top header emergency button in critical moments to broadcast live GPS coordinates to family contacts.",
                      colorTheme: "blue",
                    },
                  ]}
                  className="py-2 px-0 bg-transparent dark:bg-transparent"
                />
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* NEXT-LEVEL BIOMETRIC HEALTH HUD */}
        <BiometricHealthHUD
          stats={{
            total: stats.total,
            taken: stats.taken,
            upcoming: stats.upcoming,
            missed: missedCount,
          }}
          todayFormatted={todayFormatted}
        />

        {missedCount > 0 && (
          <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 flex items-center gap-3 animate-pulse shadow-sm shadow-destructive/10">
            <AlertCircle className="text-destructive h-6 w-6 shrink-0" />
            <div className="flex-1">
              <p className="text-sm font-bold text-destructive uppercase tracking-tight">
                Attention Head: {missedCount} {missedCount === 1 ? 'Alert' : 'Alerts'} Missed!
              </p>
              <div className="mt-1 flex flex-wrap gap-x-2 gap-y-1">
                {stats.missedMedicines > 0 && (
                  <span className="text-[10px] font-black bg-destructive/10 text-destructive px-1.5 py-0.5 rounded uppercase border border-destructive/20">
                    {stats.missedMedicines} Medicine{stats.missedMedicines > 1 ? 's' : ''}
                  </span>
                )}
                {stats.missedCheckups > 0 && (
                  <span className="text-[10px] font-black bg-destructive/10 text-destructive px-1.5 py-0.5 rounded uppercase border border-destructive/20">
                    {stats.missedCheckups} Checkup{stats.missedCheckups > 1 ? 's' : ''}
                  </span>
                )}
              </div>
              <p className="caption font-bold text-destructive/80 mt-1.5">
                Please check on: {allMissedDetails.join(", ")}
              </p>
            </div>
          </div>
        )}

        {lowStockList.length > 0 && (
          <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 flex items-center justify-between gap-4 shadow-sm animate-in fade-in duration-300">
            <div className="flex items-center gap-3 min-w-0">
              <div className="h-9 w-9 rounded-lg bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                <PackagePlus className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
                  Refill Needed &bull; {lowStockList.length} {lowStockList.length === 1 ? 'Medication' : 'Medications'} Low
                </p>
                <p className="text-xs text-foreground/85 font-medium mt-0.5 truncate">
                  {lowStockList.map(item => `${item.medicine.name} (${item.stock.pillsRemaining} left)`).join(", ")}
                </p>
              </div>
            </div>
            <Link to="/medicines" className="shrink-0">
              <Button size="sm" variant="outline" className="text-xs font-bold border-amber-500/30 text-amber-600 dark:text-amber-400 hover:bg-amber-500/15 shrink-0">
                Refill Now
              </Button>
            </Link>
          </div>
        )}

        <div>
          <h2 className="section-heading mb-3 flex items-center gap-2">
            Today's Live Schedule
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-success"></span>
            </span>
          </h2>

          {/* 24-HOUR DAY TIMELINE SCRUBBER */}
          <div className="my-3">
            <ScheduleTimeScrubber
              selectedSlot={selectedTimeSlot}
              onSelectSlot={setSelectedTimeSlot}
              doses={processedDoses}
            />
          </div>

          <div className="space-y-6">
            {/* MEDICINES SECTION */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 px-1">
                <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Medicines</span>
              </div>
              {filteredSchedules.length === 0 ? (
                <div className="text-center py-8 bg-muted/30 rounded-xl border border-dashed border-border">
                  <p className="text-xs text-muted-foreground font-medium">No medicines scheduled for today.</p>
                </div>
              ) : (
                filteredSchedules.map((dose) => (
                  <DoseCard
                    key={dose.id}
                    memberName={dose.medicines?.members?.name || "Unknown"}
                    medicineName={dose.medicines?.name || "Unknown"}
                    dosage={dose.medicines?.dosage || ""}
                    scheduledTime={dose.scheduled_time}
                    instructions={dose.medicines?.instructions || ""}
                    status={dose.status}
                    onMarkTaken={() => handleMarkTaken(
                      dose.id,
                      dose.medicines?.name,
                      dose.medicines?.members?.name,
                      dose.status
                    )}
                    onMarkMissed={() => handleMarkMissed(
                      dose.id,
                      dose.medicines?.name,
                      dose.medicines?.members?.name,
                      dose.status
                    )}
                  />
                ))
              )}
            </div>

            {/* CHECKUPS SECTION */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 px-1">
                <div className="h-1.5 w-1.5 rounded-full bg-warning" />
                <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Today's Checkups</span>
              </div>
              {todayCheckups.length === 0 ? (
                <div className="text-center py-8 bg-muted/30 rounded-xl border border-dashed border-border">
                  <p className="text-xs text-muted-foreground font-medium">No checkups scheduled for today.</p>
                </div>
              ) : (
                todayCheckups.map((checkup) => (
                  <CheckupCard
                    key={checkup.id}
                    memberName={checkup.members?.name || "Unknown"}
                    title={checkup.title}
                    type={checkup.type}
                    scheduledDate={checkup.scheduled_date}
                    status={checkup.status}
                    onMarkCompleted={() => handleMarkCheckupCompleted(
                      checkup.id,
                      checkup.title,
                      checkup.members?.name
                    )}
                    onMarkMissed={() => handleMarkCheckupMissed(
                      checkup.id,
                      checkup.title,
                      checkup.members?.name
                    )}
                  />
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Side Panel for AI Tools & History */}
      <div className="space-y-6">
        <Tabs defaultValue="pills" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="pills">Pill Scanner</TabsTrigger>
            <TabsTrigger value="allergies">Food & Allergy</TabsTrigger>
          </TabsList>
          <TabsContent value="pills" className="mt-4">
            <SmartPillScanner />
          </TabsContent>
          <TabsContent value="allergies" className="mt-4">
            <AllergyScanner />
          </TabsContent>
        </Tabs>
        
        <div className="card-medical border-primary/20 bg-primary/5">
          <h3 className="font-bold text-sm mb-4 flex items-center gap-2">
            <History className="h-4 w-4" />
            Live Activity Feed
          </h3>
          <div className="space-y-4">
            {recentTaken.length === 0 && recentCheckups.length === 0 ? (
              <p className="text-xs text-muted-foreground italic text-center py-4">
                No activity yet. Waiting for members to take meds or finish checkups...
              </p>
            ) : (
              <>
                {recentTaken.map((dose) => (
                  <div key={dose.id} className="flex items-start gap-3 border-l-2 border-success pl-3 py-1">
                    <div className="flex-1">
                      <p className="text-xs">
                        <span className="font-bold text-primary">{dose.medicines?.members?.name}</span> took
                        <span className="font-bold"> {dose.medicines?.name}</span>
                      </p>
                      <p className="text-[10px] text-muted-foreground mt-0.5">
                        Successfully logged at {dose.scheduled_time}
                      </p>
                    </div>
                    <CheckCircle2 className="h-3 w-3 text-success shrink-0 mt-1" />
                  </div>
                ))}
                {recentCheckups.map((checkup) => (
                  <div key={checkup.id} className={`flex items-start gap-3 border-l-2 ${checkup.status === 'completed' ? 'border-success' : 'border-destructive'} pl-3 py-1`}>
                    <div className="flex-1">
                      <p className="text-xs">
                        <span className={`font-bold ${checkup.status === 'completed' ? 'text-success' : 'text-destructive'}`}>{checkup.members?.name}</span> {checkup.status === 'completed' ? 'completed' : 'missed'}
                        <span className="font-bold"> {checkup.title}</span>
                      </p>
                      <p className="text-[10px] text-muted-foreground mt-0.5">
                        {checkup.status === 'completed' ? 'Appointment finished at' : 'Scheduled for'} {format(parseISO(checkup.scheduled_date), "h:mm a")}
                      </p>
                    </div>
                    {checkup.status === 'completed' ? (
                      <CheckCircle2 className="h-3 w-3 text-success shrink-0 mt-1" />
                    ) : (
                      <AlertCircle className="h-3 w-3 text-destructive shrink-0 mt-1" />
                    )}
                  </div>
                ))}
              </>
            )}
          </div>
        </div>

        <div className="card-medical">
          <h3 className="font-bold text-sm mb-2">Head's Quick Tip</h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Red alerts appear if a dose is past its time and hasn't been marked.
            Green checks confirm the member clicked the button.
          </p>
        </div>
      </div>
    </div>
  );
}
