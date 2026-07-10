import Image from "next/image";
import { ArrowRight, Ruler, Mountains, User } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/ui/Reveal";
import { ROOMS, idr, type Room } from "@/lib/content";

export function Rooms() {
  const feature = ROOMS.find((r) => r.feature);
  const rest = ROOMS.filter((r) => !r.feature);

  return (
    <section id="rooms" className="bg-ink py-[var(--space-section)] text-on-dark">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal className="max-w-2xl">
            <p className="eyebrow text-gold-soft">Rooms &amp; Suites</p>
            <h2 className="mt-6 text-[clamp(2rem,4vw,3.25rem)] text-on-dark">
              Eighteen rooms. No two the same view.
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="max-w-sm text-on-dark-muted">
              Every room is turned toward the mountains. Rates are per night, inclusive
              of highland breakfast and evening ritual tea.
            </p>
          </Reveal>
        </div>

        {/* Feature suite — wide, editorial */}
        {feature && (
          <Reveal delay={80} className="mt-16">
            <FeatureRoom room={feature} />
          </Reveal>
        )}

        {/* Remaining rooms — staggered grid */}
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
          {rest.map((room, i) => (
            <Reveal key={room.id} delay={i * 90}>
              <RoomCard room={room} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureRoom({ room }: { room: Room }) {
  return (
    <article className="relative grid grid-cols-1 overflow-hidden lg:grid-cols-2">
      <div className="relative min-h-[22rem] lg:min-h-[32rem]">
        <Image
          src={room.image}
          alt={room.alt}
          fill
          loading="lazy"
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-col justify-center bg-obsidian p-8 sm:p-12 lg:p-16">
        <p className="eyebrow text-gold-soft">{room.tagline}</p>
        <h3 className="mt-4 text-[clamp(1.75rem,3vw,2.5rem)] text-on-dark">{room.name}</h3>
        <p className="mt-5 max-w-md leading-relaxed text-on-dark-muted">{room.description}</p>

        <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4 text-sm">
          <Spec icon={<Ruler size={18} weight="light" aria-hidden />} label="Size" value={room.size} />
          <Spec icon={<Mountains size={18} weight="light" aria-hidden />} label="Outlook" value={room.view} />
          <Spec icon={<User size={18} weight="light" aria-hidden />} label="Sleeps" value={room.sleeps} />
        </dl>

        <div className="mt-10 flex flex-wrap items-end justify-between gap-6">
          <p className="text-on-dark">
            <span className="eyebrow block text-[0.6rem] text-on-dark-muted">From</span>
            <span className="font-[family-name:var(--font-display)] text-2xl [font-variant-numeric:tabular-nums]">
              {idr(room.priceIDR)}
            </span>
            <span className="text-sm text-on-dark-muted"> / night</span>
          </p>
          <a
            href={`/book/${room.id}`}
            className="group inline-flex min-h-[48px] items-center gap-2 bg-gold px-7 text-sm font-medium text-ivory transition-colors duration-200 hover:bg-brass"
          >
            View suite
            <ArrowRight size={16} weight="bold" className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
          </a>
        </div>
      </div>
    </article>
  );
}

function RoomCard({ room }: { room: Room }) {
  return (
    <article className="group relative flex h-full min-h-[26rem] flex-col justify-end overflow-hidden">
      <Image
        src={room.image}
        alt={room.alt}
        fill
        loading="lazy"
        sizes="(max-width: 768px) 100vw, 33vw"
        className="object-cover transition-transform duration-[var(--dur-hover)] ease-[var(--ease-cinematic)] group-hover:scale-[1.05]"
      />
      <div className="scrim-bottom absolute inset-0" aria-hidden />

      {/* Liquid-glass info panel */}
      <div className="glass-dark glass-sheen relative m-3 rounded-[var(--radius-glass)] p-6">
        <p className="eyebrow text-[0.6rem] text-gold-soft">{room.tagline}</p>
        <h3 className="mt-2 text-xl text-on-dark">{room.name}</h3>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-on-dark-muted">
          {room.description}
        </p>
        <div className="mt-5 flex items-center justify-between border-t border-[var(--glass-dark-border)] pt-4">
          <p className="text-on-dark">
            <span className="text-sm text-on-dark-muted">from </span>
            <span className="font-medium [font-variant-numeric:tabular-nums]">
              {idr(room.priceIDR)}
            </span>
          </p>
          <a
            href={`/book/${room.id}`}
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-gold-soft transition-colors hover:text-on-dark"
            aria-label={`View ${room.name}`}
          >
            Details
            <ArrowRight size={15} weight="bold" aria-hidden />
          </a>
        </div>
      </div>
    </article>
  );
}

function Spec({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-2.5 text-gold-soft">
      {icon}
      <div className="text-on-dark">
        <dt className="eyebrow text-[0.55rem] text-on-dark-muted">{label}</dt>
        <dd className="text-sm">{value}</dd>
      </div>
    </div>
  );
}
