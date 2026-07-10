"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { FunnelSimple, X } from "@phosphor-icons/react";
import { RoomFilters } from "@/components/booking/RoomFilters";
import { PRICE_BOUNDS, type RoomFilters as RoomFiltersState } from "@/components/booking/types";

export function FilterSheet({
  filters,
  onApply,
}: {
  filters: RoomFiltersState;
  onApply: (next: RoomFiltersState) => void;
}) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<RoomFiltersState>(filters);

  useEffect(() => {
    if (!open) return;
    setDraft(filters);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, filters]);

  const activeCount =
    (filters.priceMax < PRICE_BOUNDS.max ? 1 : 0) +
    (filters.guests > 1 ? 1 : 0) +
    (filters.views.length > 0 ? 1 : 0);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex min-h-[44px] items-center gap-2 rounded-full border border-border bg-card px-5 text-sm font-medium text-foreground shadow-sm transition-colors hover:border-gold"
      >
        <FunnelSimple size={16} weight="bold" aria-hidden />
        Filters
        {activeCount > 0 && (
          <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1.5 text-xs text-ivory">
            {activeCount}
          </span>
        )}
      </button>

      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div className="fixed inset-0 z-[1000] flex flex-col justify-end">
            <div
              className="absolute inset-0 bg-obsidian/50"
              onClick={() => setOpen(false)}
              aria-hidden
            />
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Filter rooms"
              className="relative flex max-h-[85vh] flex-col rounded-t-2xl bg-card shadow-lg"
            >
              <div className="flex items-center justify-between border-b border-border px-5 py-4">
                <p className="text-lg text-foreground">Filters</p>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close filters"
                  className="flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  <X size={18} weight="bold" aria-hidden />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-6">
                <RoomFilters filters={draft} onChange={(next) => setDraft((d) => ({ ...d, ...next }))} />
              </div>

              <div className="border-t border-border p-5">
                <button
                  type="button"
                  onClick={() => {
                    onApply(draft);
                    setOpen(false);
                  }}
                  className="flex min-h-[48px] w-full items-center justify-center rounded-full bg-gold text-sm font-medium text-ivory transition-colors duration-200 hover:bg-brass"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
