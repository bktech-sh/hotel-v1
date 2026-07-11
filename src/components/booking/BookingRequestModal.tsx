"use client";

import { useEffect, useId, useState } from "react";
import { createPortal } from "react-dom";
import { X, WhatsappLogo } from "@phosphor-icons/react";
import { idr, type Room } from "@/lib/content";
import {
  buildWhatsAppBookingUrl,
  formatDateID,
  nightsBetween,
  validateBookingRequest,
  type BookingRequestDetails,
  type BookingRequestErrors,
} from "@/components/booking/types";

const EMPTY_DETAILS: BookingRequestDetails = { fullName: "", whatsapp: "", email: "", notes: "" };

export function BookingRequestModal({
  open,
  onClose,
  room,
  checkIn,
  checkOut,
  guests,
}: {
  open: boolean;
  onClose: () => void;
  room: Room;
  checkIn: string;
  checkOut: string;
  guests: string;
}) {
  const [details, setDetails] = useState<BookingRequestDetails>(EMPTY_DETAILS);
  const [errors, setErrors] = useState<BookingRequestErrors>({});
  const formId = useId();

  useEffect(() => {
    if (!open) return;
    setDetails(EMPTY_DETAILS);
    setErrors({});
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open || typeof document === "undefined") return null;

  const nights = nightsBetween(checkIn, checkOut);
  const total = nights > 0 ? room.priceIDR * nights : room.priceIDR;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const nextErrors = validateBookingRequest(details);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const url = buildWhatsAppBookingUrl({ room, checkIn, checkOut, guests, details });
    window.open(url, "_blank", "noopener,noreferrer");
    onClose();
  }

  function update(next: Partial<BookingRequestDetails>) {
    setDetails((d) => ({ ...d, ...next }));
    setErrors((errs) => {
      const updated = { ...errs };
      for (const key of Object.keys(next) as (keyof BookingRequestDetails)[]) {
        delete updated[key];
      }
      return updated;
    });
  }

  return createPortal(
    <div className="fixed inset-0 z-[1000] flex items-end justify-center sm:items-center sm:p-6">
      <div className="absolute inset-0 bg-obsidian/50" onClick={onClose} aria-hidden />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${formId}-title`}
        className="relative flex max-h-[90vh] w-full flex-col overflow-y-auto rounded-t-2xl bg-card shadow-lg sm:max-w-md sm:rounded-2xl"
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <p id={`${formId}-title`} className="text-lg text-foreground">Formulir Reservasi</p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup formulir"
            className="flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <X size={18} weight="bold" aria-hidden />
          </button>
        </div>

        <div className="border-b border-border bg-muted/40 px-5 py-4 text-sm">
          <p className="font-medium text-foreground">{room.name}</p>
          <p className="mt-1 text-muted-foreground">
            {formatDateID(checkIn)} — {formatDateID(checkOut)} · {nights > 0 ? `${nights} malam` : "-"} · {guests} tamu
          </p>
          <p className="mt-1 font-medium text-foreground [font-variant-numeric:tabular-nums]">
            Total: {idr(total)}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-1 flex-col gap-4 px-5 py-5">
          <Field label="Nama Lengkap" error={errors.fullName} htmlFor={`${formId}-name`}>
            <input
              id={`${formId}-name`}
              type="text"
              autoComplete="name"
              value={details.fullName}
              onChange={(e) => update({ fullName: e.target.value })}
              placeholder="cth. Budi Santoso"
              className={inputClass(Boolean(errors.fullName))}
            />
          </Field>

          <Field label="Nomor WhatsApp" error={errors.whatsapp} htmlFor={`${formId}-wa`}>
            <input
              id={`${formId}-wa`}
              type="tel"
              autoComplete="tel"
              value={details.whatsapp}
              onChange={(e) => update({ whatsapp: e.target.value })}
              placeholder="cth. 081234567890"
              className={inputClass(Boolean(errors.whatsapp))}
            />
          </Field>

          <Field label="Email (opsional)" error={errors.email} htmlFor={`${formId}-email`}>
            <input
              id={`${formId}-email`}
              type="email"
              autoComplete="email"
              value={details.email}
              onChange={(e) => update({ email: e.target.value })}
              placeholder="cth. budi@email.com"
              className={inputClass(Boolean(errors.email))}
            />
          </Field>

          <Field label="Catatan Tambahan (opsional)" htmlFor={`${formId}-notes`}>
            <textarea
              id={`${formId}-notes`}
              rows={3}
              value={details.notes}
              onChange={(e) => update({ notes: e.target.value })}
              placeholder="cth. Permintaan lantai tinggi, kedatangan malam hari, dll."
              className={`${inputClass(false)} resize-none`}
            />
          </Field>

          <button
            type="submit"
            className="mt-2 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#25D366] text-sm font-medium text-white transition-colors duration-200 hover:bg-[#1DA851]"
          >
            <WhatsappLogo size={18} weight="fill" aria-hidden />
            Kirim via WhatsApp
          </button>
          <p className="text-center text-xs text-muted-foreground">
            Anda akan diarahkan ke WhatsApp untuk mengirim detail reservasi ini ke tim kami.
          </p>
        </form>
      </div>
    </div>,
    document.body
  );
}

function inputClass(hasError: boolean) {
  return `w-full min-h-[44px] rounded-lg border bg-transparent px-3.5 py-2.5 text-[0.95rem] text-foreground outline-none transition-colors duration-200 focus:border-gold ${
    hasError ? "border-destructive" : "border-border"
  }`;
}

function Field({
  label,
  error,
  htmlFor,
  children,
}: {
  label: string;
  error?: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="eyebrow block text-[0.55rem] text-muted-foreground">
        {label}
      </label>
      <div className="mt-2">{children}</div>
      {error && (
        <p role="alert" className="mt-1.5 text-sm text-destructive-soft">
          {error}
        </p>
      )}
    </div>
  );
}
