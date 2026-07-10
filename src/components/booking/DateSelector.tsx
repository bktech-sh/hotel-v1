"use client";

import { MagnifyingGlass } from "@phosphor-icons/react";
import { DateRangePicker } from "@/components/booking/DateRangePicker";
import { GuestDropdown } from "@/components/booking/GuestDropdown";
import type { SearchState } from "@/components/booking/types";

export function DateSelector({
  state,
  onChange,
}: {
  state: SearchState;
  onChange: (next: Partial<SearchState>) => void;
}) {
  return (
    <form
      aria-label="Check availability"
      onSubmit={(e) => e.preventDefault()}
      className="flex w-full flex-col overflow-visible rounded-2xl border border-border bg-card p-1.5 shadow-md sm:flex-row sm:items-stretch sm:rounded-full sm:py-1.5 sm:pl-3 sm:pr-1.5"
    >
      <DateRangePicker
        checkIn={state.checkIn}
        checkOut={state.checkOut}
        onChange={(next) => onChange(next)}
      />

      <Divider />

      <GuestDropdown value={state.guests} onChange={(guests) => onChange({ guests })} />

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

function Divider() {
  return (
    <span
      aria-hidden
      className="mx-2 my-0.5 block h-px self-stretch bg-border sm:mx-1 sm:my-0 sm:h-auto sm:w-px"
    />
  );
}
