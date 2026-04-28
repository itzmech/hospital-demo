import { Badge } from "@/components/ui/badge"

const mapLocations = [
  {
    id: "haily-mandi",
    name: "Haily Mandi Branch",
    embedUrl:
      "https://www.openstreetmap.org/export/embed.html?bbox=76.8571%2C28.4584%2C76.8771%2C28.4784&layer=mapnik&marker=28.4684%2C76.8671",
  },
  {
    id: "gurugaon",
    name: "Gurugaon Branch",
    embedUrl:
      "https://www.openstreetmap.org/export/embed.html?bbox=77.0166%2C28.4495%2C77.0366%2C28.4695&layer=mapnik&marker=28.4595%2C77.0266",
  },
]

export function MapsSection() {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
            Find Us on Map
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Easily locate our branches and get directions
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {mapLocations.map((location) => (
            <div key={location.id} className="overflow-hidden rounded-xl shadow-lg">
              <div className="bg-primary p-4">
                <Badge
                  variant="secondary"
                  className="bg-primary-foreground text-primary font-semibold"
                >
                  {location.name}
                </Badge>
              </div>
              <div className="aspect-video bg-muted">
                <iframe
                  src={location.embedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`Map of ${location.name}`}
                  className="w-full h-full min-h-[300px]"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
