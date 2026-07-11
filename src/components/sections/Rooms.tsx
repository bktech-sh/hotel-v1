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
        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end md:gap-6">
          <Reveal className="max-w-2xl">
            <p className="eyebrow text-gold-soft">Rooms &amp; Suites</p>
            <h2 className="mt-2 text-[clamp(1.5rem,4vw,3.25rem)] text-on-dark sm:mt-6">
              Eighteen rooms. No two the same view.
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="hidden max-w-sm text-on-dark-muted sm:block">
              Every room is turned toward the mountains. Rates are per night, inclusive
              of highland breakfast and evening ritual tea.
            </p>
          </Reveal>
        </div>

        {/* Feature suite — wide, editorial */}
        {feature && (
          <Reveal delay={80} className="mt-8 sm:mt-16">
            <FeatureRoom room={feature} />
          </Reveal>
        )}

        {/* Remaining rooms — staggered grid */}
        <div className="mt-6 grid grid-cols-1 gap-5 sm:mt-8 sm:gap-8 md:grid-cols-3">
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
      <div className="relative min-h-56 sm:min-h-72 lg:min-h-128">
        <Image
          src={room.image}
          alt={room.alt}
          fill
          loading="lazy"
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-col justify-center bg-obsidian p-4 sm:p-12 lg:p-16">
        <p className="eyebrow text-[0.6rem] text-gold-soft sm:text-xs">{room.tagline}</p>
        <h3 className="mt-2 text-lg text-on-dark sm:mt-4 sm:text-[clamp(1.5rem,3vw,2.5rem)]">{room.name}</h3>
        <p className="mt-1 line-clamp-2 max-w-md text-xs leading-snug text-on-dark-muted sm:mt-5 sm:line-clamp-none sm:text-base sm:leading-relaxed">{room.description}</p>

        <dl className="mt-3 hidden flex-wrap gap-x-8 gap-y-3 text-sm sm:mt-8 sm:flex sm:gap-x-10 sm:gap-y-4">
          <Spec icon={<Ruler size={18} weight="light" aria-hidden />} label="Size" value={room.size} />
          <Spec icon={<Mountains size={18} weight="light" aria-hidden />} label="Outlook" value={room.view} />
          <Spec icon={<User size={18} weight="light" aria-hidden />} label="Sleeps" value={room.sleeps} />
        </dl>

        <div className="mt-3 flex flex-wrap items-end justify-between gap-3 sm:mt-10 sm:gap-6">
          <p className="text-on-dark">
            <span className="eyebrow hidden text-[0.6rem] text-on-dark-muted sm:block">From</span>
            <span className="font-[family-name:var(--font-display)] text-base [font-variant-numeric:tabular-nums] sm:text-2xl">
              {idr(room.priceIDR)}
            </span>
            <span className="text-xs text-on-dark-muted sm:text-sm"> / night</span>
          </p>
          <a
            href={`/book/${room.id}`}
            className="group inline-flex min-h-[40px] items-center gap-2 bg-gold px-4 text-xs font-medium text-ivory transition-colors duration-200 hover:bg-brass sm:min-h-[48px] sm:px-7 sm:text-sm"
          >
            View suite
            <ArrowRight size={14} weight="bold" className="transition-transform duration-200 group-hover:translate-x-1 sm:size-4" aria-hidden />
          </a>
        </div>
      </div>
    </article>
  );
}

function RoomCard({ room }: { room: Room }) {
  return (
    <article className="group relative flex h-full min-h-56 flex-col justify-end overflow-hidden sm:min-h-104">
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
      <div className="glass-dark glass-sheen relative m-2 rounded-[var(--radius-glass)] p-3 sm:m-3 sm:p-6">
        <p className="eyebrow text-[0.55rem] text-gold-soft sm:text-[0.6rem]">{room.tagline}</p>
        <h3 className="mt-1 text-base text-on-dark sm:mt-2 sm:text-xl">{room.name}</h3>
        <p className="mt-1 line-clamp-1 text-xs leading-snug text-on-dark-muted sm:mt-3 sm:line-clamp-3 sm:text-sm sm:leading-relaxed">
          {room.description}
        </p>
        <div className="mt-2 flex items-center justify-between border-t border-[var(--glass-dark-border)] pt-2 sm:mt-5 sm:pt-4">
          <p className="text-on-dark">
            <span className="text-xs text-on-dark-muted sm:text-sm">from </span>
            <span className="text-sm font-medium [font-variant-numeric:tabular-nums] sm:text-base">
              {idr(room.priceIDR)}
            </span>
          </p>
          <a
            href={`/book/${room.id}`}
            className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-gold-soft transition-colors hover:text-on-dark sm:min-h-[44px] sm:text-sm"
            aria-label={`View ${room.name}`}
          >
            Details
            <ArrowRight size={13} weight="bold" aria-hidden className="sm:size-[15px]" />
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
