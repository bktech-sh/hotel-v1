"use client";

import { useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Room } from "@/lib/content";
import { RoomSummaryCard } from "@/components/booking/RoomSummaryCard";
import { StickyBookBar } from "@/components/booking/StickyBookBar";
import { BookingRequestModal } from "@/components/booking/BookingRequestModal";
import { initialSearchStateFromParams } from "@/components/booking/types";

export function RoomBookingSection({ room }: { room: Room }) {
  const searchParams = useSearchParams();
  const cardRef = useRef<HTMLDivElement>(null);
  const [{ checkIn, checkOut, guests }, setSearch] = useState(() =>
    initialSearchStateFromParams(searchParams)
  );
  const [modalOpen, setModalOpen] = useState(false);

  function setGuests(value: string) {
    setSearch((s) => ({ ...s, guests: value }));
  }

  return (
    <>
      <div ref={cardRef}>
        <RoomSummaryCard
          room={room}
          checkIn={checkIn}
          checkOut={checkOut}
          guests={guests}
          onChangeDates={(next) => setSearch((s) => ({ ...s, ...next }))}
          onChangeGuests={setGuests}
          onBookNow={() => setModalOpen(true)}
        />
      </div>

      <StickyBookBar
        room={room}
        targetRef={cardRef}
        checkIn={checkIn}
        checkOut={checkOut}
        onBookNow={() => setModalOpen(true)}
      />

      <BookingRequestModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        room={room}
        checkIn={checkIn}
        checkOut={checkOut}
        guests={guests}
      />
    </>
  );
}
