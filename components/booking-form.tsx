"use client"

import { FormEvent, useEffect, useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import {
  CalendarDays,
  Clock3,
  FileText,
  ShieldCheck,
  Stethoscope,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

type ProblemKey =
  | "general"
  | "critical-care"
  | "cardiology"
  | "gynecology"
  | "orthopedics"
  | "pediatrics"
  | "dermatology"

type DoctorSchedule = {
  name: string
  specialization: string
  problemKey: ProblemKey
  availableDays: number[]
  timeSlots: string[]
}

type BranchKey = "haily-mandi" | "gurugaon"

const branchLabels: Record<BranchKey, string> = {
  "haily-mandi": "Haily Mandi Branch",
  gurugaon: "Gurugaon Branch",
}

const problemLabels: Record<ProblemKey, string> = {
  general: "General consultation / fever / cough",
  "critical-care": "Emergency follow-up / internal medicine",
  cardiology: "Heart / chest / blood pressure issues",
  gynecology: "Women’s health / gynecology",
  orthopedics: "Bone / joint / back pain",
  pediatrics: "Child specialist / pediatrics",
  dermatology: "Skin / allergy / dermatology",
}

const branchSchedules: Record<BranchKey, DoctorSchedule[]> = {
  "haily-mandi": [
    {
      name: "Dr. Pradeep Chauhan",
      specialization: "Internal Medicine & Critical Care",
      problemKey: "critical-care",
      availableDays: [1, 2, 3, 4, 5, 6],
      timeSlots: ["09:30", "10:30", "12:00", "15:00", "17:00"],
    },
    {
      name: "Dr. Ramesh Kumar",
      specialization: "General Physician",
      problemKey: "general",
      availableDays: [1, 3, 5],
      timeSlots: ["09:00", "11:00", "13:00", "16:00"],
    },
    {
      name: "Dr. Sunita Sharma",
      specialization: "Gynecologist",
      problemKey: "gynecology",
      availableDays: [2, 4, 6],
      timeSlots: ["10:00", "12:30", "15:30"],
    },
    {
      name: "Dr. Anil Verma",
      specialization: "Orthopedics",
      problemKey: "orthopedics",
      availableDays: [1, 2, 3, 4, 5, 6],
      timeSlots: ["10:30", "13:30", "17:30"],
    },
    {
      name: "Dr. Priya Nair",
      specialization: "Pediatrician",
      problemKey: "pediatrics",
      availableDays: [1, 3, 6],
      timeSlots: ["09:30", "12:00", "14:30"],
    },
  ],
  gurugaon: [
    {
      name: "Dr. Neha Kapoor",
      specialization: "Cardiology & Preventive Medicine",
      problemKey: "cardiology",
      availableDays: [1, 2, 3, 4, 5, 6],
      timeSlots: ["09:00", "11:30", "14:00", "17:00"],
    },
    {
      name: "Dr. Rohit Jain",
      specialization: "General Physician",
      problemKey: "general",
      availableDays: [1, 2, 3, 4, 5, 6],
      timeSlots: ["08:30", "10:30", "13:00", "16:30"],
    },
    {
      name: "Dr. Anjali Mehta",
      specialization: "Gynecologist",
      problemKey: "gynecology",
      availableDays: [1, 3, 5],
      timeSlots: ["09:30", "12:30", "15:30"],
    },
    {
      name: "Dr. Sanjay Patel",
      specialization: "Orthopedics",
      problemKey: "orthopedics",
      availableDays: [2, 4],
      timeSlots: ["10:00", "13:00", "18:00"],
    },
    {
      name: "Dr. Meena Gupta",
      specialization: "Dermatologist",
      problemKey: "dermatology",
      availableDays: [2, 4, 6],
      timeSlots: ["09:00", "11:00", "14:00"],
    },
  ],
}

function formatDateLabel(dateValue: string) {
  return new Intl.DateTimeFormat("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(dateValue))
}

function getNextAvailableDates(availableDays: number[], count = 6) {
  const dates: string[] = []
  const cursor = new Date()
  cursor.setHours(0, 0, 0, 0)

  while (dates.length < count) {
    if (availableDays.includes(cursor.getDay())) {
      dates.push(cursor.toISOString().split("T")[0])
    }
    cursor.setDate(cursor.getDate() + 1)
  }

  return dates
}

export function BookingForm() {
  const router = useRouter()
  const [branch, setBranch] = useState<BranchKey>("haily-mandi")
  const [problemKey, setProblemKey] = useState<ProblemKey>("general")
  const [date, setDate] = useState("")
  const [time, setTime] = useState("")

  const availableDoctors = branchSchedules[branch]

  const availableProblemOptions = useMemo(
    () =>
      availableDoctors.map((doctor) => ({
        value: doctor.problemKey,
        label: problemLabels[doctor.problemKey],
      })),
    [availableDoctors]
  )

  useEffect(() => {
    const isProblemAvailable = availableDoctors.some(
      (doctor) => doctor.problemKey === problemKey
    )

    if (!isProblemAvailable) {
      setProblemKey(availableDoctors[0].problemKey)
    }
  }, [availableDoctors, problemKey])

  const selectedDoctor = useMemo(
    () =>
      availableDoctors.find((doctor) => doctor.problemKey === problemKey) ??
      availableDoctors[0],
    [availableDoctors, problemKey]
  )

  const availableDates = useMemo(
    () => getNextAvailableDates(selectedDoctor.availableDays),
    [selectedDoctor]
  )

  useEffect(() => {
    setDate(availableDates[0] ?? "")
  }, [availableDates])

  useEffect(() => {
    setTime(selectedDoctor.timeSlots[0] ?? "")
  }, [selectedDoctor])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const query = new URLSearchParams({
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      branch: branchLabels[branch],
      doctor: selectedDoctor.name,
      specialization: selectedDoctor.specialization,
      problem: problemLabels[problemKey],
      notes: String(formData.get("notes") ?? ""),
      date,
      time,
    })

    router.push(`/checkout?${query.toString()}`)
  }

  return (
    <section className="min-h-screen bg-secondary/30 px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <Card className="border-primary/10 shadow-lg">
          <CardHeader>
            <CardTitle className="text-3xl">Book an Appointment</CardTitle>
            <CardDescription>
              Choose a branch and health issue, and we will match you with the
              available doctor for the next open slot.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground" htmlFor="name">
                    Full Name
                  </label>
                  <Input id="name" name="name" placeholder="Enter your full name" required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground" htmlFor="phone">
                    Phone Number
                  </label>
                  <Input
                    id="phone"
                    name="phone"
                    placeholder="+91 98765 43210"
                    required
                    type="tel"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground" htmlFor="email">
                  Email Address
                </label>
                <Input
                  id="email"
                  name="email"
                  placeholder="you@example.com"
                  required
                  type="email"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground" htmlFor="branch">
                    Choose Branch
                  </label>
                  <select
                    className="border-input bg-background focus-visible:border-ring focus-visible:ring-ring/50 h-10 w-full rounded-md border px-3 text-sm outline-none focus-visible:ring-[3px]"
                    id="branch"
                    name="branch"
                    onChange={(event) => setBranch(event.target.value as BranchKey)}
                    required
                    value={branch}
                  >
                    {Object.entries(branchLabels).map(([value, label]) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground" htmlFor="problem">
                    Health Problem
                  </label>
                  <select
                    className="border-input bg-background focus-visible:border-ring focus-visible:ring-ring/50 h-10 w-full rounded-md border px-3 text-sm outline-none focus-visible:ring-[3px]"
                    id="problem"
                    name="problem"
                    onChange={(event) => setProblemKey(event.target.value as ProblemKey)}
                    required
                    value={problemKey}
                  >
                    {availableProblemOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="rounded-xl border border-primary/15 bg-primary/5 p-5">
                <div className="flex items-start gap-3">
                  <Stethoscope className="mt-0.5 h-5 w-5 text-primary" />
                  <div className="space-y-1">
                    <p className="font-semibold text-foreground">Assigned doctor</p>
                    <p className="text-sm text-muted-foreground">
                      {selectedDoctor.name} • {selectedDoctor.specialization}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Date and time options are automatically limited to this doctor&apos;s
                      availability at the selected branch.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground" htmlFor="notes">
                  Describe your symptoms
                </label>
                <Textarea
                  id="notes"
                  name="notes"
                  placeholder="Add any extra details the doctor should know"
                  required
                  rows={5}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground" htmlFor="date">
                    Available Date
                  </label>
                  <select
                    className="border-input bg-background focus-visible:border-ring focus-visible:ring-ring/50 h-10 w-full rounded-md border px-3 text-sm outline-none focus-visible:ring-[3px]"
                    id="date"
                    name="date"
                    onChange={(event) => setDate(event.target.value)}
                    required
                    value={date}
                  >
                    {availableDates.map((value) => (
                      <option key={value} value={value}>
                        {formatDateLabel(value)}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground" htmlFor="time">
                    Available Time
                  </label>
                  <select
                    className="border-input bg-background focus-visible:border-ring focus-visible:ring-ring/50 h-10 w-full rounded-md border px-3 text-sm outline-none focus-visible:ring-[3px]"
                    id="time"
                    name="time"
                    onChange={(event) => setTime(event.target.value)}
                    required
                    value={time}
                  >
                    {selectedDoctor.timeSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Button className="flex-1" size="lg" type="submit">
                  Continue to Checkout
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/">Back to Home</Link>
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="border-primary/10 shadow-lg">
            <CardHeader>
              <CardTitle>What happens next</CardTitle>
              <CardDescription>
                This is a demo booking journey for now.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-muted-foreground">
              <div className="flex items-start gap-3">
                <FileText className="mt-0.5 h-5 w-5 text-primary" />
                <p>Choose a branch and problem so the system can assign the right doctor.</p>
              </div>
              <div className="flex items-start gap-3">
                <CalendarDays className="mt-0.5 h-5 w-5 text-primary" />
                <p>The form automatically selects the next available doctor date for you.</p>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 text-primary" />
                <p>Only the time slots during that doctor&apos;s duty hours can be chosen.</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-primary/10 bg-primary/5 shadow-lg">
            <CardHeader>
              <CardTitle>Booking Hours</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-3">
                <Clock3 className="h-5 w-5 text-primary" />
                <span>Monday to Saturday</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock3 className="h-5 w-5 text-primary" />
                <span>9:00 AM to 7:00 PM</span>
              </div>
              <p>
                Emergency cases should still contact the hospital directly by phone.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
