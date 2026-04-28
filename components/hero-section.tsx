import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Plus, Phone, Clock } from "lucide-react"

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-slate-800 pt-32 pb-20 lg:pt-40 lg:pb-32"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-slate-800 via-slate-700 to-slate-900" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(125,151,190,0.16),_transparent_38%)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-300/20 bg-slate-200/10 px-4 py-2 text-sm text-slate-200">
              <Plus className="h-4 w-4" />
              <span>Trusted Healthcare Since 1995</span>
            </div>
            <h1 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Your Health, Our Priority
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-slate-300/90">
              Chiranjeev Hospital provides comprehensive healthcare services with experienced
              doctors and modern facilities at our Haily Mandi and Gurugaon branches.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <Button
                asChild
                size="lg"
                className="bg-slate-200 text-slate-900 hover:bg-slate-100"
              >
                <Link href="/book-appointment">Book Appointment</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-slate-300/30 bg-transparent text-white hover:bg-white/8"
              >
                <Link href="#doctors">View Our Doctors</Link>
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-xl border border-white/10 bg-white/6 p-6 backdrop-blur-sm">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-slate-200/90">
                <Plus className="h-6 w-6 text-slate-800" />
              </div>
              <p className="text-3xl font-bold text-white">25+</p>
              <p className="text-sm text-slate-300/90">Years of Service</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/6 p-6 backdrop-blur-sm">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-slate-200/90">
                <svg className="h-6 w-6 text-slate-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <p className="text-3xl font-bold text-white">50K+</p>
              <p className="text-sm text-slate-300/90">Patients Served</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/6 p-6 backdrop-blur-sm">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-slate-200/90">
                <Phone className="h-6 w-6 text-slate-800" />
              </div>
              <p className="text-3xl font-bold text-white">2</p>
              <p className="text-sm text-slate-300/90">Branches</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/6 p-6 backdrop-blur-sm">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-slate-200/90">
                <Clock className="h-6 w-6 text-slate-800" />
              </div>
              <p className="text-3xl font-bold text-white">12+</p>
              <p className="text-sm text-slate-300/90">Specializations</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
