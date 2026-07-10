"use client";

import { idr } from "@/lib/content";
import {
  GUEST_OPTIONS,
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

      <div>
        <p className="eyebrow text-[0.6rem] text-muted-foreground">Guests</p>
        <select
          value={filters.guests}
          onChange={(e) => onChange({ guests: Number(e.target.value) })}
          className="mt-3 min-h-[44px] w-full rounded-md border border-border bg-card px-3 text-sm text-foreground outline-none focus:border-gold"
          aria-label="Minimum guest capacity"
        >
          {GUEST_OPTIONS.map((n) => (
            <option key={n} value={n}>
              {n} {n === "1" ? "guest" : "guests"}
            </option>
          ))}
        </select>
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
