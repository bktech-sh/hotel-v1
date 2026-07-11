"use client";

import { useRef, useState } from "react";
import type { Room } from "@/lib/content";
import { RoomSummaryCard } from "@/components/booking/RoomSummaryCard";
import { StickyBookBar } from "@/components/booking/StickyBookBar";
import { BookingRequestModal } from "@/components/booking/BookingRequestModal";

export function RoomBookingSection({ room }: { room: Room }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <div ref={cardRef}>
        <RoomSummaryCard
          room={room}
          checkIn={checkIn}
          checkOut={checkOut}
          guests={guests}
          onChangeDates={(next) => {
            setCheckIn(next.checkIn);
            setCheckOut(next.checkOut);
          }}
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
