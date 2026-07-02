import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { EXPERIENCES, type Experience } from "@/lib/content";

// Intentional, uneven bento — breaks the "3 equal cards" rhythm.
const SPAN: Record<Experience["span"], string> = {
  tall: "md:col-span-2 md:row-span-2",
  wide: "md:col-span-2",
  std: "md:col-span-1",
};

export function Experiences() {
  return (
    <section id="experiences" className="bg-background py-[var(--space-section)]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-gold">The Days Here</p>
          <h2 className="mt-6 text-[clamp(2rem,4vw,3.25rem)] text-foreground">
            Experiences shaped by altitude.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-stone">
            There is little to do here, and that is the point. What we offer, we offer
            slowly — the water, the table, the mountain, the hours.
          </p>
        </Reveal>

        <div className="mt-14 grid auto-rows-[13rem] grid-cols-1 gap-4 sm:auto-rows-[15rem] md:grid-cols-4">
          {EXPERIENCES.map((exp, i) => (
            <Reveal
              key={exp.id}
              delay={i * 90}
              className={`${SPAN[exp.span]} group relative flex flex-col justify-end overflow-hidden`}
            >
              <Image
                src={exp.image}
                alt={exp.alt}
                fill
                loading="lazy"
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-[var(--dur-hover)] ease-[var(--ease-cinematic)] group-hover:scale-[1.05]"
              />
              <div className="scrim-bottom absolute inset-0" aria-hidden />
              <div className="relative p-6">
                <p className="eyebrow text-[0.6rem] text-gold-soft">{exp.eyebrow}</p>
                <h3 className="mt-2 text-xl text-on-dark sm:text-2xl">{exp.title}</h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-on-dark-muted">
                  {exp.copy}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
