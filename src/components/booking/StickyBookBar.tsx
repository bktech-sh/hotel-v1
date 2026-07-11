"use client";

import { useEffect, useState, type RefObject } from "react";
import { CalendarBlank } from "@phosphor-icons/react";
import { idr, type Room } from "@/lib/content";
import { fromDateKey, MONTH_NAMES, nightsBetween } from "@/components/booking/types";

function formatDisplay(value: string): string {
  const date = fromDateKey(value);
  if (!date) return "";
  return `${date.getDate()} ${MONTH_NAMES[date.getMonth()].slice(0, 3)}`;
}

export function StickyBookBar({
  room,
  targetRef,
  checkIn,
  checkOut,
  onBookNow,
}: {
  room: Room;
  targetRef: RefObject<HTMLElement | null>;
  checkIn: string;
  checkOut: string;
  onBookNow: () => void;
}) {
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    const node = targetRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => setHidden(entry.isIntersecting),
      { rootMargin: "-10% 0px -10% 0px", threshold: 0 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [targetRef]);

  const nights = nightsBetween(checkIn, checkOut);
  const total = nights > 0 ? room.priceIDR * nights : null;

  const dateLabel = checkIn && checkOut
    ? `${formatDisplay(checkIn)} — ${formatDisplay(checkOut)}`
    : "Select dates";

  function scrollToCard() {
    targetRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  return (
    <div
      className={`fixed inset-x-3 bottom-3 z-40 transition-all duration-300 ease-[var(--ease-cinematic)] sm:inset-x-6 sm:bottom-6 lg:hidden ${
        hidden ? "pointer-events-none translate-y-[calc(100%+1rem)] opacity-0" : "translate-y-0 opacity-100"
      }`}
      aria-hidden={hidden}
    >
      <div className="mx-auto flex max-w-lg items-center gap-2 rounded-full border border-border bg-card/95 p-1.5 pl-4 shadow-lg backdrop-blur">
        <span className="hidden shrink-0 text-sm font-medium text-foreground [font-variant-numeric:tabular-nums] sm:inline">
          {idr(total ?? room.priceIDR)}
          <span className="font-normal text-muted-foreground"> {total !== null ? `· ${nights}n` : "/ night"}</span>
        </span>

        <button
          type="button"
          onClick={scrollToCard}
          tabIndex={hidden ? -1 : 0}
          className="flex min-h-[40px] min-w-0 flex-1 cursor-pointer items-center gap-2 rounded-full border border-border px-3.5 py-1.5 text-left"
        >
          <CalendarBlank size={15} weight="light" className="shrink-0 text-gold" aria-hidden />
          <span className="truncate text-sm text-foreground">{dateLabel}</span>
        </button>

        <button
          type="button"
          onClick={onBookNow}
          disabled={!checkIn || !checkOut}
          tabIndex={hidden ? -1 : 0}
          className="flex min-h-[40px] shrink-0 items-center justify-center rounded-full bg-gold px-5 text-sm font-medium text-ivory transition-colors duration-200 hover:bg-brass disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-gold"
        >
          Book
        </button>
      </div>
    </div>
  );
}
