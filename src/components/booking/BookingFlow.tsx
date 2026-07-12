"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { ROOMS } from "@/lib/content";
import { DateSelector } from "@/components/booking/DateSelector";
import { RoomFilters } from "@/components/booking/RoomFilters";
import { FilterSheet } from "@/components/booking/FilterSheet";
import { RoomList } from "@/components/booking/RoomList";
import {
  applyFilters,
  initialFiltersFromSearch,
  initialSearchStateFromParams,
  type RoomFilters as RoomFiltersState,
  type SearchState,
} from "@/components/booking/types";

export function BookingFlow() {
  const searchParams = useSearchParams();
  const [search, setSearch] = useState<SearchState>(() =>
    initialSearchStateFromParams(searchParams)
  );
  const [filters, setFilters] = useState<RoomFiltersState>(() =>
    initialFiltersFromSearch(initialSearchStateFromParams(searchParams))
  );

  const rooms = applyFilters(ROOMS, filters);

  return (
    <div className="flex flex-col gap-10">
      <div>
        <p className="eyebrow text-gold">Reserve Your Stay</p>
        <h1 className="mt-3 text-[clamp(1.75rem,3.5vw,2.75rem)] text-foreground">
          Rooms &amp; Suites
        </h1>
      </div>

      <DateSelector state={search} onChange={(next) => setSearch((s) => ({ ...s, ...next }))} />

      <div className="lg:hidden">
        <FilterSheet filters={filters} onApply={setFilters} />
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[16rem_1fr]">
        <div className="hidden lg:block">
          <RoomFilters filters={filters} onChange={(next) => setFilters((f) => ({ ...f, ...next }))} />
        </div>

        <RoomList rooms={rooms} search={search} />
      </div>
    </div>
  );
}
