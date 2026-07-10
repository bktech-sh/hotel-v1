"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { CalendarBlank, CaretLeft, CaretRight } from "@phosphor-icons/react";
import {
  fromDateKey,
  MONTH_NAMES,
  nightsBetween,
  toDateKey,
  WEEKDAY_LABELS,
} from "@/components/booking/types";

const TODAY = fromDateKey("2026-07-02")!;
TODAY.setHours(0, 0, 0, 0);

function addMonths(date: Date, count: number): Date {
  return new Date(date.getFullYear(), date.getMonth() + count, 1);
}

function daysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

function formatDisplay(value: string): string {
  const date = fromDateKey(value);
  if (!date) return "";
  return `${date.getDate()} ${MONTH_NAMES[date.getMonth()].slice(0, 3)} ${date.getFullYear()}`;
}

export function DateRangePicker({
  checkIn,
  checkOut,
  onChange,
}: {
  checkIn: string;
  checkOut: string;
  onChange: (next: { checkIn: string; checkOut: string }) => void;
}) {
  const [open, setOpen] = useState(false);
  const [hoverDate, setHoverDate] = useState<string | null>(null);
  const [viewMonth, setViewMonth] = useState(() => {
    const start = fromDateKey(checkIn) ?? TODAY;
    return new Date(start.getFullYear(), start.getMonth(), 1);
  });
  const [coords, setCoords] = useState({ top: 0, left: 0, width: 0 });
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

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

  const nights = nightsBetween(checkIn, checkOut);

  const rangeEnd = checkOut || (hoverDate && checkIn && !checkOut ? hoverDate : "");
  const rangeLo = checkIn && rangeEnd ? (checkIn < rangeEnd ? checkIn : rangeEnd) : "";
  const rangeHi = checkIn && rangeEnd ? (checkIn < rangeEnd ? rangeEnd : checkIn) : "";

  function handlePick(key: string) {
    if (!checkIn || (checkIn && checkOut)) {
      onChange({ checkIn: key, checkOut: "" });
      return;
    }
    if (key <= checkIn) {
      onChange({ checkIn: key, checkOut: "" });
      return;
    }
    onChange({ checkIn, checkOut: key });
    setOpen(false);
  }

  const label = checkIn && checkOut
    ? `${formatDisplay(checkIn)} — ${formatDisplay(checkOut)}`
    : checkIn
      ? `${formatDisplay(checkIn)} — Select checkout`
      : "";

  return (
    <div ref={rootRef} className="relative flex min-w-0 flex-[2]">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="dialog"
        aria-expanded={open}
        className="flex min-h-[40px] w-full cursor-pointer items-center gap-2.5 px-3.5 py-1.5 text-left sm:min-h-[48px] sm:gap-3 sm:px-5 sm:py-2.5"
      >
        <span className="shrink-0 text-gold">
          <CalendarBlank size={18} weight="light" aria-hidden />
        </span>
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="eyebrow text-[0.5rem] text-muted-foreground sm:text-[0.55rem]">
            Check In — Check Out
          </span>
          <span className="truncate text-[0.85rem] text-foreground sm:text-[0.95rem]">
            {label || "Select dates"}
          </span>
        </span>
      </button>

      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            ref={panelRef}
            style={{ top: coords.top, left: coords.left }}
            className="fixed z-[1000] w-[min(40rem,90vw)] overflow-hidden rounded-2xl border border-border bg-card shadow-lg"
          >
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <button
                type="button"
                onClick={() => setViewMonth((m) => addMonths(m, -1))}
                aria-label="Previous month"
                className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <CaretLeft size={16} weight="bold" aria-hidden />
              </button>
              {nights > 0 && (
                <p className="text-sm text-muted-foreground">
                  {nights} {nights === 1 ? "night" : "nights"}
                </p>
              )}
              <button
                type="button"
                onClick={() => setViewMonth((m) => addMonths(m, 1))}
                aria-label="Next month"
                className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <CaretRight size={16} weight="bold" aria-hidden />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-6 p-4 sm:grid-cols-2">
              <MonthGrid
                month={viewMonth}
                checkIn={checkIn}
                rangeLo={rangeLo}
                rangeHi={rangeHi}
                onPick={handlePick}
                onHover={setHoverDate}
              />
              <MonthGrid
                month={addMonths(viewMonth, 1)}
                checkIn={checkIn}
                rangeLo={rangeLo}
                rangeHi={rangeHi}
                onPick={handlePick}
                onHover={setHoverDate}
                className="hidden sm:block"
              />
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}

function MonthGrid({
  month,
  checkIn,
  rangeLo,
  rangeHi,
  onPick,
  onHover,
  className = "",
}: {
  month: Date;
  checkIn: string;
  rangeLo: string;
  rangeHi: string;
  onPick: (key: string) => void;
  onHover: (key: string | null) => void;
  className?: string;
}) {
  const year = month.getFullYear();
  const m = month.getMonth();
  const firstWeekday = new Date(year, m, 1).getDay();
  const total = daysInMonth(year, m);

  const cells = useMemo(() => {
    const arr: (number | null)[] = Array(firstWeekday).fill(null);
    for (let day = 1; day <= total; day++) arr.push(day);
    return arr;
  }, [firstWeekday, total]);

  return (
    <div className={className}>
      <p className="text-center text-sm font-medium text-foreground">
        {MONTH_NAMES[m]} {year}
      </p>
      <div className="mt-3 grid grid-cols-7 gap-y-1 text-center">
        {WEEKDAY_LABELS.map((wd) => (
          <span key={wd} className="text-[0.65rem] font-medium uppercase tracking-wide text-muted-foreground">
            {wd}
          </span>
        ))}
        {cells.map((day, i) => {
          if (day === null) return <span key={`empty-${i}`} />;
          const key = toDateKey(new Date(year, m, day));
          const isPast = key < toDateKey(TODAY);
          const isCheckIn = key === checkIn;
          const isInRange = rangeLo && rangeHi && key > rangeLo && key < rangeHi;
          const isEdge = key === rangeLo || key === rangeHi;

          return (
            <button
              key={key}
              type="button"
              disabled={isPast}
              onClick={() => onPick(key)}
              onMouseEnter={() => onHover(key)}
              onMouseLeave={() => onHover(null)}
              className={`mx-auto flex h-8 w-8 items-center justify-center rounded-full text-sm transition-colors duration-150 ${
                isPast
                  ? "cursor-not-allowed text-muted-foreground opacity-40"
                  : isCheckIn || isEdge
                    ? "bg-gold text-ivory"
                    : isInRange
                      ? "bg-gold/15 text-foreground"
                      : "text-foreground hover:bg-muted"
              }`}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}
