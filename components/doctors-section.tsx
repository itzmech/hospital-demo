"use client"

import Link from "next/link"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Calendar, Star, Award } from "lucide-react"

interface Doctor {
  name: string
  specialization: string
  availability: string
  initials: string
}

interface MainDoctor extends Doctor {
  title: string
  experience: string
  description: string
}

const mainDoctors: { hailyMandi: MainDoctor; gurugaon: MainDoctor } = {
  hailyMandi: {
    name: "Dr. Pradeep Chauhan",
    title: "Chief Medical Officer",
    specialization: "Internal Medicine & Critical Care",
    experience: "25+ Years Experience",
    availability: "Mon–Sat",
    initials: "PC",
    description: "Leading the Haily Mandi branch with expertise in emergency care and internal medicine.",
  },
  gurugaon: {
    name: "Dr. Neha Kapoor",
    title: "Medical Director",
    specialization: "Cardiology & Preventive Medicine",
    experience: "20+ Years Experience",
    availability: "Mon–Sat",
    initials: "NK",
    description: "Heading our Gurugaon center with specialization in cardiac care and preventive health.",
  },
}

const hailyMandiDoctors: Doctor[] = [
  {
    name: "Dr. Ramesh Kumar",
    specialization: "General Physician",
    availability: "Mon, Wed, Fri",
    initials: "RK",
  },
  {
    name: "Dr. Sunita Sharma",
    specialization: "Gynecologist",
    availability: "Tue, Thu, Sat",
    initials: "SS",
  },
  {
    name: "Dr. Anil Verma",
    specialization: "Orthopedics",
    availability: "Mon–Sat",
    initials: "AV",
  },
  {
    name: "Dr. Priya Nair",
    specialization: "Pediatrician",
    availability: "Mon, Wed, Sat",
    initials: "PN",
  },
]

const gurugaonDoctors: Doctor[] = [
  {
    name: "Dr. Vikram Singh",
    specialization: "Cardiologist",
    availability: "Mon–Fri",
    initials: "VS",
  },
  {
    name: "Dr. Meena Gupta",
    specialization: "Dermatologist",
    availability: "Tue, Thu, Sat",
    initials: "MG",
  },
  {
    name: "Dr. Rohit Jain",
    specialization: "General Physician",
    availability: "Mon–Sat",
    initials: "RJ",
  },
  {
    name: "Dr. Anjali Mehta",
    specialization: "Gynecologist",
    availability: "Mon, Wed, Fri",
    initials: "AM",
  },
  {
    name: "Dr. Sanjay Patel",
    specialization: "Orthopedics",
    availability: "Tue, Thu",
    initials: "SP",
  },
]

function MainDoctorCard({ doctor, location }: { doctor: MainDoctor; location: string }) {
  return (
    <Card className="overflow-hidden border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5 shadow-lg mb-8">
      <CardContent className="p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
          <div className="relative">
            <Avatar className="h-24 w-24 bg-primary text-primary-foreground ring-4 ring-primary/20">
              <AvatarFallback className="bg-primary text-primary-foreground text-2xl font-bold">
                {doctor.initials}
              </AvatarFallback>
            </Avatar>
            <div className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-accent text-accent-foreground">
              <Star className="h-4 w-4 fill-current" />
            </div>
          </div>
          <div className="flex-1 text-center sm:text-left">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-1">
              <h3 className="text-xl font-bold text-foreground">{doctor.name}</h3>
              <span className="inline-flex items-center gap-1 rounded-full bg-accent/20 px-3 py-1 text-xs font-semibold text-accent">
                <Award className="h-3 w-3" />
                {doctor.title}
              </span>
            </div>
            <p className="text-base font-semibold text-primary">{doctor.specialization}</p>
            <p className="mt-1 text-sm text-muted-foreground">{doctor.experience}</p>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{doctor.description}</p>
            <div className="mt-4 flex flex-col sm:flex-row items-center gap-3">
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>Available: {doctor.availability}</span>
              </div>
              <Button
                asChild
                className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90"
              >
                <Link href="/book-appointment">Book Appointment</Link>
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function DoctorCard({ doctor }: { doctor: Doctor }) {
  return (
    <Card className="overflow-hidden border-border hover:shadow-lg transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <Avatar className="h-16 w-16 bg-primary text-primary-foreground">
            <AvatarFallback className="bg-primary text-primary-foreground text-lg font-semibold">
              {doctor.initials}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-foreground">{doctor.name}</h3>
            <p className="text-sm text-accent font-medium">{doctor.specialization}</p>
            <div className="mt-2 flex items-center gap-1 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4" />
              <span>{doctor.availability}</span>
            </div>
          </div>
        </div>
        <Button
          asChild
          className="mt-4 w-full bg-primary text-primary-foreground hover:bg-primary/90"
        >
          <Link href="/book-appointment">Book</Link>
        </Button>
      </CardContent>
    </Card>
  )
}

export function DoctorsSection() {
  return (
    <section id="doctors" className="py-20 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
            Our Doctors
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Meet our team of experienced healthcare professionals
          </p>
        </div>

        <Tabs defaultValue="haily-mandi" className="w-full">
          <TabsList className="mx-auto mb-8 grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="haily-mandi">Haily Mandi</TabsTrigger>
            <TabsTrigger value="gurugaon">Gurugaon</TabsTrigger>
          </TabsList>

          <TabsContent value="haily-mandi">
            <MainDoctorCard doctor={mainDoctors.hailyMandi} location="Haily Mandi" />
            <h3 className="text-lg font-semibold text-foreground mb-4">Other Specialists</h3>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {hailyMandiDoctors.map((doctor) => (
                <DoctorCard key={doctor.name} doctor={doctor} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="gurugaon">
            <MainDoctorCard doctor={mainDoctors.gurugaon} location="Gurugaon" />
            <h3 className="text-lg font-semibold text-foreground mb-4">Other Specialists</h3>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {gurugaonDoctors.map((doctor) => (
                <DoctorCard key={doctor.name} doctor={doctor} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  )
}
