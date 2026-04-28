import Link from "next/link"
import { MapPin, Phone } from "lucide-react"
import { MedicalCross } from "@/components/icons/medical-cross"

const quickLinks = [
  { href: "#home", label: "Home" },
  { href: "#locations", label: "Locations" },
  { href: "#doctors", label: "Doctors" },
  { href: "#contact", label: "Contact" },
]

const branches = [
  {
    name: "Haily Mandi Branch",
    address: "Main Bazaar Road, Haily Mandi, Haryana",
    phone: "+91-98765-43210",
  },
  {
    name: "Gurugaon Branch",
    address: "Sector 14, Gurugaon, Haryana",
    phone: "+91-98765-43211",
  },
]

export function Footer() {
  return (
    <footer id="contact" className="bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent">
                <MedicalCross className="h-6 w-6 text-accent-foreground" />
              </div>
              <span className="text-xl font-bold">Chiranjeev Hospital</span>
            </div>
            <p className="mt-4 text-background/70 text-sm leading-relaxed">
              Your Health, Our Priority. Providing quality healthcare services
              since 1995 with compassion and excellence.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="flex flex-col gap-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-background/70 hover:text-background transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Branches */}
          {branches.map((branch) => (
            <div key={branch.name}>
              <h3 className="text-lg font-semibold mb-4">{branch.name}</h3>
              <div className="flex flex-col gap-3">
                <div className="flex items-start gap-2 text-sm text-background/70">
                  <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                  <span>{branch.address}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-background/70">
                  <Phone className="h-4 w-4 shrink-0" />
                  <a
                    href={`tel:${branch.phone}`}
                    className="hover:text-background transition-colors"
                  >
                    {branch.phone}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Copyright */}
        <div className="mt-12 border-t border-background/20 pt-8 text-center">
          <p className="text-sm text-background/60">
            © {new Date().getFullYear()} Chiranjeev Hospital. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
