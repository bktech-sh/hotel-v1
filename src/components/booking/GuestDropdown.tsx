"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { UsersThree, CaretDown, Check } from "@phosphor-icons/react";
import { GUEST_OPTIONS } from "@/components/booking/types";

export function GuestDropdown({
  value,
  onChange,
  label = "Guests",
}: {
  value: string;
  onChange: (next: string) => void;
  label?: string;
}) {
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0, width: 0 });
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLUListElement>(null);

  useLayoutEffect(() => {
    if (!open || !rootRef.current) return;
    const update = () => {
      const rect = rootRef.current!.getBoundingClientRect();
      setCoords({ top: rect.bottom + window.scrollY + 8, left: rect.left + window.scrollX, width: rect.width });
    };
    update();
    window.addEventListener("scroll", update, true);
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update, true);
      window.removeEventListener("resize", update);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (rootRef.current?.contains(target)) return;
      if (panelRef.current?.contains(target)) return;
      setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative flex min-w-0 flex-1 flex-col">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="flex min-h-[40px] w-full cursor-pointer items-center gap-2.5 px-3.5 py-1.5 text-left sm:min-h-[48px] sm:gap-3 sm:px-5 sm:py-2.5"
      >
        <span className="shrink-0 text-gold">
          <UsersThree size={18} weight="light" aria-hidden />
        </span>
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="eyebrow text-[0.5rem] text-muted-foreground sm:text-[0.55rem]">{label}</span>
          <span className="text-[0.85rem] text-foreground sm:text-[0.95rem]">
            {value} {value === "1" ? "guest" : "guests"}
          </span>
        </span>
        <CaretDown
          size={14}
          weight="bold"
          className={`shrink-0 text-muted-foreground transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          aria-hidden
        />
      </button>

      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <ul
            ref={panelRef}
            role="listbox"
            aria-label={label}
            style={{ top: coords.top, left: coords.left, width: Math.max(coords.width, 160) }}
            className="fixed z-[1000] overflow-hidden rounded-xl border border-border bg-card py-1.5 shadow-lg"
          >
            {GUEST_OPTIONS.map((n) => {
              const selected = n === value;
              return (
                <li key={n}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={selected}
                    onClick={() => {
                      onChange(n);
                      setOpen(false);
                    }}
                    className={`flex min-h-[40px] w-full items-center justify-between gap-2 px-4 text-left text-sm transition-colors duration-150 ${
                      selected ? "text-gold" : "text-foreground hover:bg-muted"
                    }`}
                  >
                    {n} {n === "1" ? "guest" : "guests"}
                    {selected && <Check size={14} weight="bold" aria-hidden />}
                  </button>
                </li>
              );
            })}
          </ul>,
          document.body
        )}
    </div>
  );
}
