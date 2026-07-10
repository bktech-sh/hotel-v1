import Image from "next/image";
import { Ruler, Mountains, User } from "@phosphor-icons/react/dist/ssr";
import { idr, type Room } from "@/lib/content";

export function RoomList({ rooms }: { rooms: Room[] }) {
  if (rooms.length === 0) {
    return (
      <div className="flex min-h-[16rem] flex-col items-center justify-center rounded-xl border border-dashed border-border p-10 text-center">
        <p className="text-foreground">No rooms match your filters.</p>
        <p className="mt-1 text-sm text-muted-foreground">Try widening your price range or guest count.</p>
      </div>
    );
  }

  return (
    <ul className="space-y-5">
      {rooms.map((room) => (
        <li key={room.id}>
          <RoomCard room={room} />
        </li>
      ))}
    </ul>
  );
}

function RoomCard({ room }: { room: Room }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-shadow duration-200 hover:shadow-md sm:flex-row">
      <div className="relative h-56 w-full shrink-0 sm:h-auto sm:w-72">
        <Image
          src={room.image}
          alt={room.alt}
          fill
          loading="lazy"
          sizes="(max-width: 640px) 100vw, 288px"
          className="object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <p className="eyebrow text-[0.6rem] text-gold">{room.tagline}</p>
          <h3 className="mt-1.5 text-xl text-foreground">{room.name}</h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {room.description}
          </p>

          <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted-foreground">
            <Spec icon={<Ruler size={15} weight="light" aria-hidden />} value={room.size} />
            <Spec icon={<Mountains size={15} weight="light" aria-hidden />} value={room.view} />
            <Spec icon={<User size={15} weight="light" aria-hidden />} value={room.sleeps} />
          </dl>
        </div>

        <div className="mt-5 flex flex-wrap items-end justify-between gap-4 border-t border-border pt-4">
          <p>
            <span className="block text-xs text-muted-foreground">from</span>
            <span className="text-lg font-medium text-foreground [font-variant-numeric:tabular-nums]">
              {idr(room.priceIDR)}
            </span>
            <span className="text-xs text-muted-foreground"> / night</span>
          </p>
          <a
            href={`/book/${room.id}`}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-gold px-6 text-sm font-medium text-ivory transition-colors duration-200 hover:bg-brass"
          >
            Select room
          </a>
        </div>
      </div>
    </article>
  );
}

function Spec({ icon, value }: { icon: React.ReactNode; value: string }) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="text-gold">{icon}</span>
      {value}
    </div>
  );
}
