"use client";

import { useId, useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarBlank, UsersThree, MagnifyingGlass } from "@phosphor-icons/react";

/**
 * Liquid-glass availability bar.
 *  - Mobile: a rounded glass CARD; fields stacked full-width, separated by
 *    horizontal hairlines, each with a comfortable 48px+ tap height.
 *  - sm+: a slim single-line PILL with vertical hairline dividers.
 * Fully keyboard-navigable: every control is a native input/select with a
 * visible <label>. Submitting is a no-op demo handler (front-end only).
 */
export function BookingBar() {
  const base = useId();
  const router = useRouter();
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");

  const today = "2026-07-02";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (checkIn) params.set("checkIn", checkIn);
    if (checkOut) params.set("checkOut", checkOut);
    if (guests) params.set("guests", guests);
    router.push(`/book${params.size ? `?${params.toString()}` : ""}`);
  };

  return (
    <form
      aria-label="Check availability"
      onSubmit={handleSubmit}
      className="glass glass-sheen relative flex w-full flex-col overflow-hidden rounded-2xl p-1.5 sm:flex-row sm:items-stretch sm:rounded-full sm:py-1.5 sm:pl-3 sm:pr-1.5"
    >
      <Field
        id={`${base}-in`}
        label="Arrival"
        icon={<CalendarBlank size={18} weight="light" aria-hidden />}
      >
        <input
          id={`${base}-in`}
          type="date"
          min={today}
          value={checkIn}
          onChange={(e) => setCheckIn(e.target.value)}
          className="w-full bg-transparent text-[0.85rem] text-on-dark outline-none [color-scheme:dark] sm:text-[0.95rem]"
          aria-label="Arrival date"
        />
      </Field>

      <Divider />

      <Field
        id={`${base}-out`}
        label="Departure"
        icon={<CalendarBlank size={18} weight="light" aria-hidden />}
      >
        <input
          id={`${base}-out`}
          type="date"
          min={checkIn || today}
          value={checkOut}
          onChange={(e) => setCheckOut(e.target.value)}
          className="w-full bg-transparent text-[0.85rem] text-on-dark outline-none [color-scheme:dark] sm:text-[0.95rem]"
          aria-label="Departure date"
        />
      </Field>

      <Divider />

      <Field
        id={`${base}-guests`}
        label="Guests"
        icon={<UsersThree size={18} weight="light" aria-hidden />}
      >
        <select
          id={`${base}-guests`}
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
          className="w-full appearance-none bg-transparent text-[0.85rem] text-on-dark outline-none sm:text-[0.95rem]"
        >
          {["1", "2", "3", "4", "5", "6"].map((n) => (
            <option key={n} value={n} className="bg-obsidian text-ivory">
              {n} {n === "1" ? "guest" : "guests"}
            </option>
          ))}
        </select>
      </Field>

      <button
        type="submit"
        className="mt-1.5 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-gold px-7 text-sm font-medium text-ivory transition-colors duration-200 hover:bg-brass sm:mt-0 sm:min-h-full sm:w-auto sm:shrink-0 sm:rounded-full"
      >
        <MagnifyingGlass size={18} weight="bold" aria-hidden />
        <span>Check Availability</span>
      </button>
    </form>
  );
}

/** Horizontal hairline between stacked fields on mobile; vertical on sm+. */
function Divider() {
  return (
    <span
      aria-hidden
      className="mx-2 my-0.5 block h-px self-stretch bg-[var(--glass-border)] sm:mx-1 sm:my-0 sm:h-auto sm:w-px"
    />
  );
}

function Field({
  id,
  label,
  icon,
  children,
}: {
  id: string;
  label: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <label
      htmlFor={id}
      className="flex min-h-[40px] flex-1 cursor-pointer items-center gap-2.5 px-3.5 py-1.5 text-left sm:min-h-[48px] sm:gap-3 sm:px-5 sm:py-2.5"
    >
      <span className="shrink-0 text-gold-soft">{icon}</span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="eyebrow text-[0.5rem] text-on-dark-muted sm:text-[0.55rem]">{label}</span>
        {children}
      </span>
    </label>
  );
}
