"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { ROOMS } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { DateSelector } from "@/components/booking/DateSelector";
import { RoomFilters } from "@/components/booking/RoomFilters";
import { FilterSheet } from "@/components/booking/FilterSheet";
import { RoomList } from "@/components/booking/RoomList";
import {
  applyFilters,
  DEFAULT_FILTERS,
  initialSearchStateFromParams,
  type RoomFilters as RoomFiltersState,
  type SearchState,
} from "@/components/booking/types";

export function BookingFlow() {
  const searchParams = useSearchParams();
  const [search, setSearch] = useState<SearchState>(() =>
    initialSearchStateFromParams(searchParams)
  );
  const [filters, setFilters] = useState<RoomFiltersState>(DEFAULT_FILTERS);

  const rooms = applyFilters(ROOMS, filters);

  return (
    <div className="flex flex-col gap-10">
      <Reveal>
        <p className="eyebrow text-gold">Reserve Your Stay</p>
        <h1 className="mt-3 text-[clamp(1.75rem,3.5vw,2.75rem)] text-foreground">
          Rooms &amp; Suites
        </h1>
      </Reveal>

      <Reveal delay={80}>
        <DateSelector state={search} onChange={(next) => setSearch((s) => ({ ...s, ...next }))} />
      </Reveal>

      <Reveal delay={120} className="lg:hidden">
        <FilterSheet filters={filters} onApply={setFilters} />
      </Reveal>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[16rem_1fr]">
        <Reveal delay={120} className="hidden lg:block">
          <RoomFilters filters={filters} onChange={(next) => setFilters((f) => ({ ...f, ...next }))} />
        </Reveal>

        <Reveal delay={160}>
          <RoomList rooms={rooms} />
        </Reveal>
      </div>
    </div>
  );
}
