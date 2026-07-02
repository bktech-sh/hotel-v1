import Image from "next/image";
import { AirplaneTilt, Car, MapPin, Compass } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/ui/Reveal";

const ROUTES = [
  {
    icon: <AirplaneTilt size={22} weight="light" aria-hidden />,
    title: "By air",
    detail:
      "Fly to Minangkabau International (PDG), Padang. Direct connections from Jakarta, Kuala Lumpur and Singapore.",
  },
  {
    icon: <Car size={22} weight="light" aria-hidden />,
    title: "The transfer",
    detail:
      "A private car meets every arrival — a two-and-a-half hour ascent through the highlands to the estate.",
  },
  {
    icon: <Compass size={22} weight="light" aria-hidden />,
    title: "The setting",
    detail:
      "Above Bukittinggi, between Mount Marapi and Mount Singgalang, overlooking the caldera toward Lake Maninjau.",
  },
];

export function Location() {
  return (
    <section id="location" className="bg-background py-[var(--space-section)]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-6 lg:grid-cols-2 lg:items-center lg:gap-20 lg:px-10">
        <Reveal className="order-2 lg:order-1">
          <p className="eyebrow text-gold">Getting Here</p>
          <h2 className="mt-6 text-[clamp(2rem,4vw,3.25rem)] text-foreground">
            Deliberately hard to reach.
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-stone">
            The highlands do not give themselves up easily — and that is their gift.
            We handle every step of the journey so that the last hour of road feels
            like the beginning of the rest.
          </p>

          <ul className="mt-10 space-y-8">
            {ROUTES.map((r) => (
              <li key={r.title} className="flex gap-5">
                <span className="mt-0.5 flex h-11 w-11 flex-none items-center justify-center border border-border text-gold">
                  {r.icon}
                </span>
                <div>
                  <h3 className="text-lg text-foreground">{r.title}</h3>
                  <p className="mt-1.5 max-w-sm text-[0.95rem] leading-relaxed text-muted-foreground">
                    {r.detail}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <address className="mt-10 flex items-start gap-3 not-italic text-stone">
            <MapPin size={20} weight="light" className="mt-0.5 flex-none text-gold" aria-hidden />
            <span>
              Jalan Raya Ngarai Sianok, Bukittinggi
              <br />
              Sumatera Barat 26136, Indonesia
            </span>
          </address>
        </Reveal>

        {/* Stylised location plate (swap for an interactive map) */}
        <Reveal delay={120} className="order-1 lg:order-2">
          <div className="relative overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?q=80&w=1400&auto=format&fit=crop"
              alt="An aerial view over the highlands of Sumatera Barat surrounding the estate — temporary Unsplash photography (swap for an interactive map)."
              width={1400}
              height={1000}
              loading="lazy"
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="w-full object-cover"
            />
            <div className="glass-dark glass-sheen absolute bottom-4 left-4 rounded-[var(--radius-glass)] px-5 py-3">
              <p className="eyebrow text-[0.55rem] text-on-dark-muted">Coordinates</p>
              <p className="text-sm text-on-dark [font-variant-numeric:tabular-nums]">
                0.3056° S, 100.3692° E
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
