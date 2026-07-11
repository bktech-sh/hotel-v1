"use client";

import { Sparkle } from "@phosphor-icons/react";
import { idr, type Room } from "@/lib/content";
import { DateRangePicker } from "@/components/booking/DateRangePicker";
import { GuestDropdown } from "@/components/booking/GuestDropdown";
import { nightsBetween, roomRating } from "@/components/booking/types";

export function RoomSummaryCard({
  room,
  checkIn,
  checkOut,
  guests,
  onChangeDates,
  onChangeGuests,
  onBookNow,
}: {
  room: Room;
  checkIn: string;
  checkOut: string;
  guests: string;
  onChangeDates: (next: { checkIn: string; checkOut: string }) => void;
  onChangeGuests: (guests: string) => void;
  onBookNow: () => void;
}) {
  const nights = nightsBetween(checkIn, checkOut);
  const total = nights > 0 ? room.priceIDR * nights : null;
  const rating = roomRating(room);

  return (
    <div className="relative overflow-hidden rounded-2xl border-2 border-gold/40 bg-card p-5 shadow-[0_16px_40px_-12px_rgba(0,0,0,0.25)] sm:p-6">
      <div className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-gold via-gold-soft to-gold" aria-hidden />

      <div className="flex items-center justify-between gap-3">
        <p className="eyebrow text-[0.6rem] text-muted-foreground">Book Now</p>
        <div className="flex items-center gap-1 rounded-md bg-gold/10 px-2 py-1 text-xs font-medium text-gold">
          <Sparkle size={12} weight="fill" aria-hidden />
          {rating.toFixed(1)}
        </div>
      </div>

      <div className="mt-4 flex flex-col overflow-visible rounded-xl border border-border">
        <div className="flex">
          <DateRangePicker checkIn={checkIn} checkOut={checkOut} onChange={onChangeDates} />
        </div>
        <div className="flex border-t border-border">
          <GuestDropdown value={guests} onChange={onChangeGuests} label="Guests" />
        </div>
      </div>

      <div className="mt-5 space-y-2 border-t border-border pt-5 text-sm">
        <div className="flex items-center justify-between text-muted-foreground">
          <span>Room type</span>
          <span className="text-foreground">{room.name}</span>
        </div>
        <div className="flex items-center justify-between text-muted-foreground">
          <span>Rate per night</span>
          <span className="text-foreground [font-variant-numeric:tabular-nums]">{idr(room.priceIDR)}</span>
        </div>
        {nights > 0 && (
          <div className="flex items-center justify-between text-muted-foreground">
            <span>{nights} {nights === 1 ? "night" : "nights"}</span>
            <span className="text-foreground [font-variant-numeric:tabular-nums]">{idr(room.priceIDR * nights)}</span>
          </div>
        )}
      </div>

      <div className="mt-5 flex items-center justify-between rounded-xl bg-gold/8 px-4 py-4">
        <span className="text-sm font-medium text-foreground">Total price</span>
        <span className="text-lg font-semibold text-gold [font-variant-numeric:tabular-nums]">
          {total !== null ? idr(total) : idr(room.priceIDR)}
        </span>
      </div>

      <button
        type="button"
        disabled={!checkIn || !checkOut}
        onClick={onBookNow}
        className="mt-5 flex min-h-[52px] w-full items-center justify-center rounded-full bg-gold text-base font-semibold text-ivory transition-all duration-200 hover:-translate-y-0.5 hover:bg-brass disabled:cursor-not-allowed disabled:translate-y-0 disabled:opacity-40 disabled:hover:bg-gold"
      >
        Book Now
      </button>
    </div>
  );
}
