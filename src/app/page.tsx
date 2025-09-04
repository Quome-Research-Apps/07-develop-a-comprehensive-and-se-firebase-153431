"use client";

import React, { useState, useMemo, useEffect } from "react";
import {
  Bell,
  ChevronDown,
  Download,
  Pill,
  PlusCircle,
  User,
  Clock,
  CheckCircle2,
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";

import type { Medication } from "@/lib/types";
import { AdherenceChart } from "@/components/adherence-chart";
import { MedicationScheduleForm } from "@/components/medication-schedule-form";
import { parseMedicationSchedule } from "@/lib/parsers";
import { cn } from "@/lib/utils";

const initialMedications: Medication[] = [
    { id: '1', name: 'Lisinopril', dosage: '10mg', time: '08:00', taken: true },
    { id: '2', name: 'Metformin', dosage: '500mg', time: '08:00', taken: false },
    { id: '3', name: 'Simvastatin', dosage: '20mg', time: '20:00', taken: false },
    { id: '4', name: 'Amlodipine', dosage: '5mg', time: '08:00', taken: true },
    { id: '5', name: 'Amoxicillin', dosage: '250mg', time: '14:00', taken: false },
];

export default function Home() {
  const [medications, setMedications] = useState<Medication[]>(initialMedications);
  const [isSheetOpen, setSheetOpen] = useState(false);
  const [date, setDate] = useState<Date | null>(null);

  useEffect(() => {
    setDate(new Date());
  }, []);

  const handleScheduleGenerated = (scheduleString: string) => {
    const newMeds = parseMedicationSchedule(scheduleString);
    setMedications(newMeds);
    setSheetOpen(false);
  };

  const toggleMedicationTaken = (id: string) => {
    setMedications(
      medications.map((med) =>
        med.id === id ? { ...med, taken: !med.taken } : med
      )
    );
  };

  const groupedMeds = useMemo(() => {
    const morning: Medication[] = [];
    const afternoon: Medication[] = [];
    const evening: Medication[] = [];

    medications.forEach((med) => {
      const hour = parseInt(med.time.split(":")[0]);
      if (hour < 12) morning.push(med);
      else if (hour < 17) afternoon.push(med);
      else evening.push(med);
    });

    return { morning, afternoon, evening };
  }, [medications]);

  const adherenceData = useMemo(() => {
    const total = medications.length;
    const taken = medications.filter((m) => m.taken).length;
    return { taken, total };
  }, [medications]);

  return (
    <div className="flex flex-col min-h-screen w-full bg-blue-50/50">
      <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background/80 backdrop-blur-lg px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6 py-2">
        <div className="flex items-center gap-2">
          <Pill className="h-6 w-6 text-primary" />
          <h1 className="text-xl font-bold text-foreground font-headline">
            PillTrack Pal
          </h1>
        </div>
        <div className="ml-auto flex items-center gap-4">
          <Button variant="ghost" size="icon">
            <Bell className="h-5 w-5" />
            <span className="sr-only">Toggle notifications</span>
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center gap-2">
                <Avatar className="h-8 w-8">
                  <AvatarImage src="https://picsum.photos/100/100" alt="User avatar" data-ai-hint="person portrait" />
                  <AvatarFallback>
                    <User className="h-5 w-5" />
                  </AvatarFallback>
                </Avatar>
                <span className="hidden md:inline">Jane Doe</span>
                <ChevronDown className="h-4 w-4 hidden md:inline" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Settings</DropdownMenuItem>
              <DropdownMenuItem>Support</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Logout</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      <main className="flex-1 p-4 sm:px-6 sm:py-0 md:p-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold tracking-tight font-headline">
              Welcome back, Jane!
            </h2>
            <p className="text-muted-foreground">
              Here is your medication plan for{" "}
              {date ? date.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : 'today'}.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button onClick={() => setSheetOpen(true)} className="gap-1">
              <PlusCircle className="h-4 w-4" />
              <span className="hidden sm:inline">Generate Schedule</span>
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="gap-1">
                  <Download className="h-4 w-4" />
                  <span className="hidden sm:inline">Export</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>Export as PDF</DropdownMenuItem>
                <DropdownMenuItem>Export as CSV</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-4">
          <Card className="md:col-span-2 lg:col-span-3">
            <CardHeader>
              <CardTitle>Today's Schedule</CardTitle>
              <CardDescription>
                You have {medications.length} medications scheduled for today.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {medications.length > 0 ? (
                <div className="space-y-6">
                  {groupedMeds.morning.length > 0 && (
                    <MedicationGroup
                      title="Morning"
                      meds={groupedMeds.morning}
                      onToggle={toggleMedicationTaken}
                    />
                  )}
                  {groupedMeds.afternoon.length > 0 && (
                    <MedicationGroup
                      title="Afternoon"
                      meds={groupedMeds.afternoon}
                      onToggle={toggleMedicationTaken}
                    />
                  )}
                  {groupedMeds.evening.length > 0 && (
                    <MedicationGroup
                      title="Evening"
                      meds={groupedMeds.evening}
                      onToggle={toggleMedicationTaken}
                    />
                  )}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Pill className="mx-auto h-12 w-12 text-muted-foreground" />
                  <h3 className="mt-4 text-lg font-medium">No medications scheduled</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Generate a new schedule to get started.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          <div className="md:col-span-1 lg:col-span-1 space-y-6">
            <AdherenceChart medications={medications} />
          </div>
        </div>
      </main>

      <Sheet open={isSheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent className="sm:max-w-lg">
          <SheetHeader className="mb-4">
            <SheetTitle>Generate New Schedule</SheetTitle>
            <SheetDescription>
              Describe your medication regimen below. Include names, dosages,
              and frequency. Our AI will create a schedule for you.
            </SheetDescription>
          </SheetHeader>
          <MedicationScheduleForm onScheduleGenerated={handleScheduleGenerated} />
        </SheetContent>
      </Sheet>
    </div>
  );
}

function MedicationGroup({
  title,
  meds,
  onToggle,
}: {
  title: string;
  meds: Medication[];
  onToggle: (id: string) => void;
}) {
  return (
    <div>
      <h3 className="text-lg font-semibold mb-3 font-headline">{title}</h3>
      <div className="space-y-3">
        {meds.map((med, index) => (
          <React.Fragment key={med.id}>
            <MedicationItem med={med} onToggle={onToggle} />
            {index < meds.length - 1 && <Separator />}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

function MedicationItem({
  med,
  onToggle,
}: {
  med: Medication;
  onToggle: (id: string) => void;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-4 transition-all p-2 rounded-lg",
        med.taken && "bg-accent/10"
      )}
    >
      <Checkbox
        id={med.id}
        checked={med.taken}
        onCheckedChange={() => onToggle(med.id)}
        className="h-5 w-5"
      />
      <div className="flex-1 grid gap-1">
        <label
          htmlFor={med.id}
          className={cn(
            "font-medium cursor-pointer transition-all",
            med.taken && "line-through text-muted-foreground"
          )}
        >
          {med.name}
        </label>
        <p
          className={cn(
            "text-sm text-muted-foreground transition-all",
            med.taken && "line-through"
          )}
        >
          {med.dosage}
        </p>
      </div>
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        {med.taken ? (
          <CheckCircle2 className="h-5 w-5 text-accent" />
        ) : (
          <Clock className="h-4 w-4" />
        )}
        <span>{med.time}</span>
      </div>
    </div>
  );
}
