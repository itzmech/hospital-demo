import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, Phone, Clock, ExternalLink } from "lucide-react"

const locations = [
  {
    id: "haily-mandi",
    name: "Haily Mandi Branch",
    address: "Main Bazaar Road, Haily Mandi, Haryana",
    phone: "+91-98765-43210",
    timing: "Mon–Sat, 9:00 AM – 7:00 PM",
    mapUrl: "https://maps.google.com/?q=Haily+Mandi,+Haryana,+India",
  },
  {
    id: "gurugaon",
    name: "Gurugaon Branch",
    address: "Sector 14, Gurugaon, Haryana",
    phone: "+91-98765-43211",
    timing: "Mon–Sat, 8:00 AM – 8:00 PM",
    mapUrl: "https://maps.google.com/?q=Sector+14,+Gurgaon,+Haryana,+India",
  },
]

export function LocationCards() {
  return (
    <section id="locations" className="py-20 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
            Our Locations
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Visit us at any of our two branches for quality healthcare services
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {locations.map((location) => (
            <Card
              key={location.id}
              id={location.id}
              className="overflow-hidden border-border shadow-lg hover:shadow-xl transition-shadow"
            >
              <CardHeader className="bg-primary/5 border-b border-border">
                <CardTitle className="flex items-center gap-2 text-foreground">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
                    <MapPin className="h-5 w-5 text-primary-foreground" />
                  </div>
                  {location.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="flex flex-col gap-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-foreground">Address</p>
                      <p className="text-sm text-muted-foreground">{location.address}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-foreground">Phone</p>
                      <a
                        href={`tel:${location.phone}`}
                        className="text-sm text-primary hover:underline"
                      >
                        {location.phone}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-foreground">Timing</p>
                      <p className="text-sm text-muted-foreground">{location.timing}</p>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    className="mt-2 w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                    asChild
                  >
                    <a href={location.mapUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      View on Map
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
