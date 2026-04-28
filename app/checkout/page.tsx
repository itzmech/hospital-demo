"use client"

import Link from "next/link"
import { useMemo, useState } from "react"
import { useSearchParams } from "next/navigation"
import { CheckCircle2, CreditCard, ShieldCheck, Stethoscope } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export default function CheckoutPage() {
  const searchParams = useSearchParams()
  const [isPaid, setIsPaid] = useState(false)

  const details = useMemo(
    () => ({
      name: searchParams.get("name") || "Patient",
      email: searchParams.get("email") || "Not provided",
      phone: searchParams.get("phone") || "Not provided",
      branch: searchParams.get("branch") || "Not selected",
      doctor: searchParams.get("doctor") || "Not assigned",
      specialization: searchParams.get("specialization") || "Not assigned",
      problem: searchParams.get("problem") || "Not provided",
      notes: searchParams.get("notes") || "Not provided",
      date: searchParams.get("date") || "Not selected",
      time: searchParams.get("time") || "Not selected",
    }),
    [searchParams]
  )

  return (
    <section className="min-h-screen bg-secondary/30 px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_0.9fr]">
        <Card className="border-primary/10 shadow-lg">
          <CardHeader>
            <CardTitle className="text-3xl">Checkout</CardTitle>
            <CardDescription>
              Review the booking details below and complete the demo payment.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border bg-background p-4">
                <p className="text-sm text-muted-foreground">Patient Name</p>
                <p className="mt-1 font-semibold">{details.name}</p>
              </div>
              <div className="rounded-lg border bg-background p-4">
                <p className="text-sm text-muted-foreground">Phone</p>
                <p className="mt-1 font-semibold">{details.phone}</p>
              </div>
              <div className="rounded-lg border bg-background p-4">
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="mt-1 font-semibold break-all">{details.email}</p>
              </div>
              <div className="rounded-lg border bg-background p-4">
                <p className="text-sm text-muted-foreground">Appointment Slot</p>
                <p className="mt-1 font-semibold">
                  {details.date} at {details.time}
                </p>
              </div>
              <div className="rounded-lg border bg-background p-4">
                <p className="text-sm text-muted-foreground">Branch</p>
                <p className="mt-1 font-semibold">{details.branch}</p>
              </div>
              <div className="rounded-lg border bg-background p-4">
                <p className="text-sm text-muted-foreground">Assigned Doctor</p>
                <p className="mt-1 font-semibold">{details.doctor}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {details.specialization}
                </p>
              </div>
            </div>

            <div className="rounded-lg border bg-background p-4">
              <p className="text-sm text-muted-foreground">Selected Health Concern</p>
              <p className="mt-2 leading-relaxed">{details.problem}</p>
            </div>

            <div className="rounded-lg border bg-background p-4">
              <p className="text-sm text-muted-foreground">Symptoms / Notes</p>
              <p className="mt-2 leading-relaxed">{details.notes}</p>
            </div>

            <div className="rounded-xl border border-primary/15 bg-primary/5 p-5">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 text-primary" />
                <div>
                  <p className="font-semibold">Demo payment notice</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    This page simulates a payment flow. No real transaction is processed.
                  </p>
                </div>
              </div>
            </div>

            {isPaid ? (
              <div className="rounded-xl border border-green-200 bg-green-50 p-5 text-green-900">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5" />
                  <div>
                    <p className="font-semibold">Appointment booked successfully</p>
                    <p className="mt-1 text-sm">
                      Your appointment request has been recorded for {details.date} at{" "}
                      {details.time}. This is still a demo confirmation.
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button className="flex-1" size="lg" onClick={() => setIsPaid(true)}>
                  <CreditCard className="h-4 w-4" />
                  Pay Demo Fee
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/book-appointment">Edit Booking</Link>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="border-primary/10 shadow-lg">
            <CardHeader>
              <CardTitle>Appointment Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div className="flex items-center justify-between border-b pb-3">
                <span className="text-muted-foreground">Consultation</span>
                <span className="font-medium">{details.problem}</span>
              </div>
              <div className="flex items-center justify-between border-b pb-3">
                <span className="text-muted-foreground">Doctor</span>
                <span className="font-medium">{details.doctor}</span>
              </div>
              <div className="flex items-center justify-between border-b pb-3">
                <span className="text-muted-foreground">Branch</span>
                <span className="font-medium">{details.branch}</span>
              </div>
              <div className="flex items-center justify-between border-b pb-3">
                <span className="text-muted-foreground">Demo Fee</span>
                <span className="font-medium">Rs. 499</span>
              </div>
              <div className="flex items-center justify-between text-base font-semibold">
                <span>Total</span>
                <span>Rs. 499</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-primary/10 bg-slate-950 text-white shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Stethoscope className="h-5 w-5" />
                Need urgent help?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-slate-300">
              <p>
                For emergency care, call the hospital directly instead of waiting for
                an online booking response.
              </p>
              <Button asChild className="w-full bg-blue-500 text-white hover:bg-blue-600">
                <Link href="/">Return to Homepage</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
