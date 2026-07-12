import { GALLERY, ROOMS, TESTIMONIALS, idr, type Room } from "@/lib/content";

export const GUEST_OPTIONS = ["1", "2", "3", "4", "5", "6"] as const;

export type SearchState = {
  checkIn: string;
  checkOut: string;
  guests: string;
};

const DATE_KEY_RE = /^\d{4}-\d{2}-\d{2}$/;

/** Builds validated initial SearchState from URL search params, discarding anything malformed. */
export function initialSearchStateFromParams(params: URLSearchParams): SearchState {
  const checkIn = params.get("checkIn") ?? "";
  const checkOut = params.get("checkOut") ?? "";
  const guests = params.get("guests");

  const validDates =
    DATE_KEY_RE.test(checkIn) && DATE_KEY_RE.test(checkOut) && nightsBetween(checkIn, checkOut) > 0;
  const validGuests = guests && (GUEST_OPTIONS as readonly string[]).includes(guests);

  return {
    checkIn: validDates ? checkIn : "",
    checkOut: validDates ? checkOut : "",
    guests: validGuests ? guests : "2",
  };
}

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

/** Seeds RoomFilters.guests from a validated SearchState (e.g. the homepage's guest selection). */
export function initialFiltersFromSearch(search: SearchState): RoomFilters {
  const guests = Number(search.guests);
  return {
    ...DEFAULT_FILTERS,
    guests: Number.isFinite(guests) && guests > 0 ? guests : DEFAULT_FILTERS.guests,
  };
}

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

/** "3 Agustus 2026" style, Indonesian month names, from a YYYY-MM-DD key. */
const MONTH_NAMES_ID = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
] as const;

export function formatDateID(value: string): string {
  const date = fromDateKey(value);
  if (!date) return "-";
  return `${date.getDate()} ${MONTH_NAMES_ID[date.getMonth()]} ${date.getFullYear()}`;
}

export type BookingRequestDetails = {
  fullName: string;
  whatsapp: string;
  notes: string;
};

export type BookingRequestErrors = Partial<Record<keyof BookingRequestDetails, string>>;

export function validateBookingRequest(details: BookingRequestDetails): BookingRequestErrors {
  const errors: BookingRequestErrors = {};
  if (!details.fullName.trim()) errors.fullName = "Nama lengkap wajib diisi.";
  if (!details.whatsapp.trim()) {
    errors.whatsapp = "Nomor WhatsApp wajib diisi.";
  } else if (!/^\+?[\d\s-]{9,15}$/.test(details.whatsapp.trim())) {
    errors.whatsapp = "Nomor WhatsApp tidak valid.";
  }
  return errors;
}

const WHATSAPP_NUMBER = "6281268529556";

/** Builds the full booking-request WhatsApp deep link with a rich, formatted message. */
export function buildWhatsAppBookingUrl({
  room,
  checkIn,
  checkOut,
  guests,
  details,
}: {
  room: Room;
  checkIn: string;
  checkOut: string;
  guests: string;
  details: BookingRequestDetails;
}): string {
  const nights = nightsBetween(checkIn, checkOut);
  const total = nights > 0 ? room.priceIDR * nights : room.priceIDR;

  const lines = [
    "*PERMINTAAN RESERVASI — GRAND MALINDO HOTEL*",
    "",
    "Halo, saya ingin memesan kamar dengan detail berikut:",
    "",
    "*Detail Kamar*",
    `Tipe Kamar: ${room.name}`,
    `Ukuran: ${room.size}`,
    `Pemandangan: ${room.view}`,
    `Kapasitas: ${room.sleeps}`,
    "",
    "*Detail Menginap*",
    `Check In: ${formatDateID(checkIn)}`,
    `Check Out: ${formatDateID(checkOut)}`,
    `Jumlah Malam: ${nights > 0 ? nights : "-"}`,
    `Jumlah Tamu: ${guests} ${guests === "1" ? "orang" : "orang"}`,
    "",
    "*Rincian Harga*",
    `Harga per Malam: ${idr(room.priceIDR)}`,
    `Total Harga: ${idr(total)}`,
    "",
    "*Data Pemesan*",
    `Nama Lengkap: ${details.fullName.trim()}`,
    `Nomor WhatsApp: ${details.whatsapp.trim()}`,
    `Catatan Tambahan: ${details.notes.trim() || "-"}`,
    "",
    "Mohon konfirmasi ketersediaan kamar untuk tanggal tersebut. Terima kasih.",
  ];

  const text = encodeURIComponent(lines.join("\n"));
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}
