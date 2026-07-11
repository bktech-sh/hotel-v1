import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";

export function Story() {
  return (
    <section id="story" className="bg-background py-[var(--space-section)]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 lg:grid-cols-12 lg:gap-20 lg:px-10">
        {/* Image cluster — offset, overlapping, intentionally asymmetric */}
        <div className="relative lg:col-span-5 lg:col-start-1">
          <Reveal className="relative">
            <Image
              src="https://images.unsplash.com/photo-1528181304800-259b08848526?q=80&w=1200&auto=format&fit=crop"
              alt="A traditional peaked-roof structure catching morning mist in the highlands — temporary Unsplash photography."
              width={1200}
              height={1500}
              loading="lazy"
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="h-56 w-full object-cover sm:h-auto"
            />
          </Reveal>
          <Reveal
            delay={140}
            className="absolute -bottom-12 -right-6 hidden w-56 shadow-[var(--shadow-lg)] sm:block lg:-right-16 lg:w-72"
          >
            <Image
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=900&auto=format&fit=crop"
              alt="A warm, hand-crafted architectural detail in golden light — temporary Unsplash photography."
              width={900}
              height={700}
              loading="lazy"
              sizes="288px"
              className="w-full object-cover"
            />
          </Reveal>
        </div>

        {/* Narrative */}
        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal>
            <p className="eyebrow text-gold">Our Sense of Place</p>
            <h2 className="mt-3 text-[clamp(1.5rem,4vw,3.25rem)] text-foreground sm:mt-6">
              Built in the grain of
              <br className="hidden sm:block" /> the Minangkabau highlands.
            </h2>
          </Reveal>

          <Reveal delay={120}>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-stone sm:mt-8 sm:space-y-6 sm:text-[1.0625rem]">
              <p>
                The highlands above Bukittinggi have drawn travellers for a century —
                for the caldera light, the tea slopes, and the great peaked roofs of the
                rumah gadang that seem to lift toward the volcanoes. Grand Malindo was raised
                here in that same spirit: not imposed on the land, but folded into it.
              </p>
              <p className="hidden sm:block">
                Local craftsmen shaped the peaked ceilings and the hand-carved screens.
                The songket in each room is woven in nearby Pandai Sikek. Even the water is
                of this place — drawn warm from the springs beneath the ridge. What we offer
                is not a hotel dressed as culture, but a house that belongs to West Sumatra.
              </p>
            </div>
          </Reveal>

          <Reveal delay={220}>
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-4 sm:mt-12 sm:gap-x-14 sm:gap-y-8">
              {[
                { figure: "1,240 m", label: "Above sea level" },
                { figure: "18", label: "Suites & villas" },
                { figure: "3", label: "Volcanoes in view" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-[family-name:var(--font-display)] text-2xl text-foreground [font-variant-numeric:tabular-nums] sm:text-4xl">
                    {stat.figure}
                  </p>
                  <p className="eyebrow mt-1 text-[0.6rem] text-muted-foreground sm:mt-2 sm:text-[0.65rem]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
