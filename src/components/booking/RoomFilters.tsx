"use client";

import { idr } from "@/lib/content";
import { GuestDropdown } from "@/components/booking/GuestDropdown";
import {
  PRICE_BOUNDS,
  VIEW_OPTIONS,
  type RoomFilters as RoomFiltersState,
} from "@/components/booking/types";

export function RoomFilters({
  filters,
  onChange,
}: {
  filters: RoomFiltersState;
  onChange: (next: Partial<RoomFiltersState>) => void;
}) {
  return (
    <aside className="space-y-8">
      <div>
        <p className="eyebrow text-[0.6rem] text-muted-foreground">Price per night</p>
        <input
          type="range"
          min={PRICE_BOUNDS.min}
          max={PRICE_BOUNDS.max}
          step={100_000}
          value={filters.priceMax}
          onChange={(e) => onChange({ priceMax: Number(e.target.value) })}
          className="mt-4 w-full accent-gold"
          aria-label="Maximum price per night"
        />
        <div className="mt-2 flex items-center justify-between text-sm text-muted-foreground">
          <span>{idr(PRICE_BOUNDS.min)}</span>
          <span className="font-medium text-foreground">Up to {idr(filters.priceMax)}</span>
        </div>
      </div>

      <div className="rounded-xl border border-border">
        <GuestDropdown
          value={String(filters.guests)}
          onChange={(next) => onChange({ guests: Number(next) })}
          label="Guests"
        />
      </div>

      <div>
        <p className="eyebrow text-[0.6rem] text-muted-foreground">Outlook</p>
        <ul className="mt-3 space-y-2.5">
          {VIEW_OPTIONS.map((view) => {
            const checked = filters.views.includes(view);
            return (
              <li key={view}>
                <label className="flex min-h-[28px] cursor-pointer items-center gap-2.5 text-sm text-foreground">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                      onChange({
                        views: checked
                          ? filters.views.filter((v) => v !== view)
                          : [...filters.views, view],
                      })
                    }
                    className="h-4 w-4 accent-gold"
                  />
                  {view}
                </label>
              </li>
            );
          })}
        </ul>
      </div>

      {(filters.priceMax < PRICE_BOUNDS.max || filters.guests > 1 || filters.views.length > 0) && (
        <button
          type="button"
          onClick={() => onChange({ priceMax: PRICE_BOUNDS.max, guests: 1, views: [] })}
          className="text-sm font-medium text-gold underline-offset-4 transition-colors hover:text-brass hover:underline"
        >
          Clear all filters
        </button>
      )}
    </aside>
  );
}
