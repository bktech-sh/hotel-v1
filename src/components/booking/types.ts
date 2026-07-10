import { GALLERY, ROOMS, TESTIMONIALS, type Room } from "@/lib/content";

export const GUEST_OPTIONS = ["1", "2", "3", "4", "5", "6"] as const;

export type SearchState = {
  checkIn: string;
  checkOut: string;
  guests: string;
};

/** Nights between two YYYY-MM-DD strings, UTC-safe. 0 if invalid or non-positive. */
export function nightsBetween(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 0;
  const inDate = new Date(`${checkIn}T00:00:00Z`);
  const outDate = new Date(`${checkOut}T00:00:00Z`);
  if (Number.isNaN(inDate.getTime()) || Number.isNaN(outDate.getTime())) return 0;
  const diff = Math.round((outDate.getTime() - inDate.getTime()) / 86_400_000);
  return diff > 0 ? diff : 0;
}

/** YYYY-MM-DD for a local Date, no timezone conversion. */
export function toDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** Parse a YYYY-MM-DD string into a local midnight Date. Null if empty/invalid. */
export function fromDateKey(value: string): Date | null {
  if (!value) return null;
  const [y, m, d] = value.split("-").map(Number);
  if (!y || !m || !d) return null;
  const date = new Date(y, m - 1, d);
  return Number.isNaN(date.getTime()) ? null : date;
}

export const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
] as const;

export const WEEKDAY_LABELS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"] as const;

/** Max guest capacity parsed from a Room's "sleeps" string, e.g. "2–4 guests" -> 4. */
export function maxSleeps(room: Room): number {
  const matches = room.sleeps.match(/\d+/g);
  if (!matches) return 0;
  return Math.max(...matches.map(Number));
}

export const PRICE_BOUNDS = {
  min: Math.min(...ROOMS.map((r) => r.priceIDR)),
  max: Math.max(...ROOMS.map((r) => r.priceIDR)),
};

export const VIEW_OPTIONS = Array.from(new Set(ROOMS.map((r) => r.view)));

export type RoomFilters = {
  priceMax: number;
  guests: number;
  views: string[];
};

export const DEFAULT_FILTERS: RoomFilters = {
  priceMax: PRICE_BOUNDS.max,
  guests: 1,
  views: [],
};

export function applyFilters(rooms: Room[], filters: RoomFilters): Room[] {
  return rooms.filter((r) => {
    if (r.priceIDR > filters.priceMax) return false;
    if (maxSleeps(r) < filters.guests) return false;
    if (filters.views.length > 0 && !filters.views.includes(r.view)) return false;
    return true;
  });
}

/** Deterministic photo set per room: its own image first, then a rotating slice of GALLERY. */
export function roomGallery(room: Room): { src: string; alt: string }[] {
  const roomIndex = ROOMS.findIndex((r) => r.id === room.id);
  const offset = roomIndex < 0 ? 0 : roomIndex;
  const rotated = [...GALLERY.slice(offset), ...GALLERY.slice(0, offset)];
  return [{ src: room.image, alt: room.alt }, ...rotated.slice(0, 4)];
}

/** Deterministic 1–5 rating derived from the room id, so it's stable across renders. */
export function roomRating(room: Room): number {
  const seed = room.id.split("").reduce((sum, ch) => sum + ch.charCodeAt(0), 0);
  return Math.round((4.6 + (seed % 5) / 25) * 10) / 10;
}

/** Deterministic subset of TESTIMONIALS to show as this room's reviews. */
export function roomReviews(room: Room) {
  const roomIndex = ROOMS.findIndex((r) => r.id === room.id);
  const offset = roomIndex < 0 ? 0 : roomIndex;
  const rotated = [...TESTIMONIALS.slice(offset), ...TESTIMONIALS.slice(0, offset)];
  return rotated;
}
